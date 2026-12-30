/* ============================================================
   Student Progress Store + Teacher Class Score Collector
   Supports:
   1. Immediate localStorage persistence & live teacher sync
   2. Compact Base64 Submission Code (CN1-...) for offline/LMS collection
   3. Optional Real-Time Google Sheets (Apps Script) Webhook Sync
   4. UTF-8 BOM CSV Excel Export
   ============================================================ */

window.AppStore = (() => {
  const STUDENT_KEY = 'nd_student_state_v3';
  const CLASS_KEY = 'nd_teacher_class_v3';
  const CONFIG_KEY = 'nd_teacher_config_v1';

  function emptyUnitStages() {
    return { vocab: null, dialogue: null, grammar: null, speaking: null, game: null, workbook: null, assess: null };
  }

  function defaultAllUnits() {
    const obj = {};
    for (let i = 1; i <= 8; i++) obj[i] = emptyUnitStages();
    return obj;
  }

  const DEFAULT_STUDENT = {
    studentId: '10101',
    name: '한여름',
    className: '1학년 1반',
    activeUnit: 1,
    streak: 1,
    xp: 0,
    hearts: 5,
    stages: emptyUnitStages(), // mirrors active unit 1 for backwards compatibility
    unitStages: defaultAllUnits(),
    workbook: {
      hanziCounts: {}
    },
    matchBest: 0,
    examAttempted: {}, // { 1: { score, at }, ... }
    speechHistory: {},
    wrongNotes: [],
    corePhrases: {}, // { 1: { hanzi, pinyin }, ... }
    corePhrase: {
      hanzi: '',
      pinyin: ''
    },
    lastSubmittedAt: null
  };

  const DEMO_STUDENTS = [
    {
      studentId: '10102', name: '김동해', className: '1학년 1반', xp: 245, streak: 4,
      stages: { vocab: 95, dialogue: 100, grammar: 90, speaking: 88, game: 100, workbook: 100, assess: 95 },
      wrongNotes: [{ cn: '不客气', py: 'Bú kèqi.', kr: '천만에요 (不 성조변화)', prompt: '不 성조 표기' }],
      corePhrase: { hanzi: '你好!', pinyin: 'Nǐ hǎo!' },
      updatedAt: '2026-12-29 10:15', isDemo: true
    },
    {
      studentId: '10105', name: '박서연', className: '1학년 1반', xp: 215, streak: 3,
      stages: { vocab: 90, dialogue: 90, grammar: 80, speaking: 92, game: 90, workbook: 85, assess: 85 },
      wrongNotes: [{ cn: '明天见', py: 'Míngtiān jiàn!', kr: '내일 만나자', prompt: '작별 인사 구별' }],
      corePhrase: { hanzi: '早上好!', pinyin: 'Zǎoshang hǎo!' },
      updatedAt: '2026-12-29 10:22', isDemo: true
    },
    {
      studentId: '10109', name: '이준호', className: '1학년 1반', xp: 165, streak: 2,
      stages: { vocab: 80, dialogue: 75, grammar: 65, speaking: 78, game: 80, workbook: 69, assess: 70 },
      wrongNotes: [
        { cn: '不谢', py: 'Bú xiè.', kr: '천만에 (不+4성→2성)', prompt: '不 성조 변화' },
        { cn: '对不起', py: 'Duìbuqǐ!', kr: '미안해', prompt: '사과 표현' }
      ],
      corePhrase: { hanzi: '你好!', pinyin: 'Nǐ hǎo!' },
      updatedAt: '2026-12-29 11:04', isDemo: true
    },
    {
      studentId: '10203', name: '최지우', className: '1학년 2반', xp: 250, streak: 5,
      stages: { vocab: 100, dialogue: 100, grammar: 100, speaking: 96, game: 100, workbook: 100, assess: 100 },
      wrongNotes: [],
      corePhrase: { hanzi: '大家好!', pinyin: 'Dàjiā hǎo!' },
      updatedAt: '2026-12-29 11:30', isDemo: true
    },
    {
      studentId: '10211', name: '정민재', className: '1학년 2반', xp: 110, streak: 1,
      stages: { vocab: 70, dialogue: 80, grammar: 60, speaking: 72, game: null, workbook: 46, assess: 60 },
      wrongNotes: [
        { cn: '晚上好', py: 'Wǎnshang hǎo!', kr: '저녁 인사', prompt: '시간별 인사' },
        { cn: '她们', py: 'tāmen', kr: '그녀들', prompt: '인칭대명사 구분' }
      ],
      corePhrase: { hanzi: '你好', pinyin: 'Nǐ hǎo' },
      updatedAt: '2026-12-29 13:10', isDemo: true
    }
  ];

  function loadStudent() {
    try {
      const raw = localStorage.getItem(STUDENT_KEY);
      if (!raw) return JSON.parse(JSON.stringify(DEFAULT_STUDENT));
      const parsed = JSON.parse(raw);
      const mergedUnits = defaultAllUnits();
      for (let i = 1; i <= 8; i++) {
        mergedUnits[i] = { ...emptyUnitStages(), ...(parsed.unitStages?.[i] || {}) };
      }
      return {
        ...DEFAULT_STUDENT,
        ...parsed,
        stages: mergedUnits[1],
        unitStages: mergedUnits,
        examAttempted: typeof parsed.examAttempted === 'object' && parsed.examAttempted !== null ? parsed.examAttempted : {},
        corePhrases: parsed.corePhrases || {},
        corePhrase: { ...DEFAULT_STUDENT.corePhrase, ...(parsed.corePhrase || {}) }
      };
    } catch (_) {
      return JSON.parse(JSON.stringify(DEFAULT_STUDENT));
    }
  }

  function saveStudent(state) {
    localStorage.setItem(STUDENT_KEY, JSON.stringify(state));
    // Auto-mirror to local class dashboard if student has completed at least 1 stage or XP > 0
    if (state.xp > 0) {
      upsertClassRecord(buildRecordFromStudent(state));
    }
  }

  function formatNow() {
    const d = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  function buildRecordFromStudent(st) {
    const unitScores = {};
    for (let u = 1; u <= 8; u++) {
      const us = st.unitStages?.[u] || (u === 1 ? st.stages : {});
      unitScores[u] = {};
      for (const k of ['vocab', 'dialogue', 'grammar', 'speaking', 'game', 'workbook', 'assess']) {
        unitScores[u][k] = us?.[k] ? us[k].score : null;
      }
    }
    return {
      studentId: st.studentId || '00000',
      name: st.name || '이름없음',
      className: st.className || '미지정',
      xp: st.xp || 0,
      streak: st.streak || 1,
      stages: unitScores[1],
      unitScores,
      wrongNotes: (st.wrongNotes || []).slice(0, 12),
      corePhrases: st.corePhrases || {},
      corePhrase: st.corePhrases?.[1] || st.corePhrase || { hanzi: '', pinyin: '' },
      updatedAt: formatNow(),
      isDemo: false
    };
  }

  function loadClassRecords() {
    try {
      const raw = localStorage.getItem(CLASS_KEY);
      if (!raw) {
        localStorage.setItem(CLASS_KEY, JSON.stringify(DEMO_STUDENTS));
        return JSON.parse(JSON.stringify(DEMO_STUDENTS));
      }
      return JSON.parse(raw);
    } catch (_) {
      return JSON.parse(JSON.stringify(DEMO_STUDENTS));
    }
  }

  function saveClassRecords(records) {
    localStorage.setItem(CLASS_KEY, JSON.stringify(records));
  }

  function upsertClassRecord(rec) {
    const list = loadClassRecords();
    const idx = list.findIndex((r) => r.studentId === rec.studentId && r.name === rec.name);
    if (idx >= 0) {
      list[idx] = { ...list[idx], ...rec };
    } else {
      list.unshift(rec);
    }
    saveClassRecords(list);
    return list;
  }

  function resetDemoClass(includeDemo = true) {
    const st = loadStudent();
    const base = includeDemo ? JSON.parse(JSON.stringify(DEMO_STUDENTS)) : [];
    if (st.xp > 0) base.unshift(buildRecordFromStudent(st));
    saveClassRecords(base);
    return base;
  }

  function loadTeacherConfig() {
    try {
      const def = { webhookUrl: '', pin: '1234', examMode: false };
      return { ...def, ...(JSON.parse(localStorage.getItem(CONFIG_KEY)) || {}) };
    } catch (_) {
      return { webhookUrl: '', pin: '1234', examMode: false };
    }
  }

  function saveTeacherConfig(cfg) {
    localStorage.setItem(CONFIG_KEY, JSON.stringify(cfg));
  }

  // ==================== SUBMISSION CODE (UTF-8 Safe Base64) ====================
  function encodeSubmission(st) {
    const rec = buildRecordFromStudent(st);
    const compact = {
      i: rec.studentId,
      n: rec.name,
      c: rec.className,
      x: rec.xp,
      s: rec.stages,
      w: (rec.wrongNotes || []).map((x) => ({ cn: x.cn, py: x.py, kr: x.kr })),
      p: rec.corePhrase,
      t: rec.updatedAt
    };
    const json = JSON.stringify(compact);
    const bytes = new TextEncoder().encode(json);
    let bin = '';
    bytes.forEach((b) => (bin += String.fromCharCode(b)));
    return 'CN1-' + btoa(bin);
  }

  function decodeSubmission(code) {
    const clean = (code || '').trim();
    if (!clean.startsWith('CN1-')) throw new Error('유효한 제출 코드(CN1-...)가 아닙니다.');
    const b64 = clean.slice(4);
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const json = new TextDecoder().decode(bytes);
    const c = JSON.parse(json);
    return {
      studentId: c.i || '00000',
      name: c.n || '학생',
      className: c.c || '미지정',
      xp: c.x || 0,
      streak: 1,
      stages: c.s || {},
      wrongNotes: c.w || [],
      corePhrase: c.p || { hanzi: '', pinyin: '' },
      updatedAt: c.t || formatNow(),
      isDemo: false
    };
  }

  async function pushToWebhook(st) {
    const cfg = loadTeacherConfig();
    if (!cfg.webhookUrl) return { ok: false, reason: 'no_url' };
    const rec = buildRecordFromStudent(st);
    try {
      await fetch(cfg.webhookUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(rec)
      });
      return { ok: true };
    } catch (e) {
      return { ok: false, reason: e.message };
    }
  }

  function calcAvgScore(stages) {
    const vals = Object.values(stages || {}).filter((v) => typeof v === 'number');
    if (!vals.length) return null;
    return Math.round(vals.reduce((a, b) => a + b, 0) / vals.length);
  }

  function calcCompletionPct(stages) {
    const keys = ['vocab', 'dialogue', 'grammar', 'speaking', 'game', 'workbook', 'assess'];
    const done = keys.filter((k) => stages && typeof stages[k] === 'number').length;
    return Math.round((done / keys.length) * 100);
  }

  function exportCSV(records) {
    const headers = ['반', '학번', '이름', '총XP', '완료율(%)', '평균점수', '단어', '회화', '어법', '발음말하기', '탈출왕게임', '쓰기워크북', '확인평가', '핵심표현한마디', '최근학습일시'];
    const rows = records.map((r) => {
      const st = r.stages || {};
      const avg = calcAvgScore(st);
      const pct = calcCompletionPct(st);
      const phrase = r.corePhrase && r.corePhrase.hanzi ? `${r.corePhrase.hanzi} (${r.corePhrase.pinyin})` : '';
      return [
        r.className, r.studentId, r.name, r.xp, pct, avg ?? '-',
        st.vocab ?? '-', st.dialogue ?? '-', st.grammar ?? '-',
        st.speaking ?? '-', st.game ?? '-', st.workbook ?? '-', st.assess ?? '-',
        phrase, r.updatedAt || ''
      ].map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',');
    });
    const csv = '\uFEFF' + [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `천재중국어_제1과_성적표_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return {
    loadStudent,
    saveStudent,
    buildRecordFromStudent,
    loadClassRecords,
    saveClassRecords,
    upsertClassRecord,
    resetDemoClass,
    loadTeacherConfig,
    saveTeacherConfig,
    encodeSubmission,
    decodeSubmission,
    pushToWebhook,
    calcAvgScore,
    calcCompletionPct,
    exportCSV
  };
})();
