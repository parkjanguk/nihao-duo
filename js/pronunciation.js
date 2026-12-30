/* ============================================================
   Unit 0: 중국어의 발음 & 성조표 (교과서 16~27쪽)
   - Interactive 4-Tone 5-level pitch curve & audio comparison
   - Interactive 21 Initials (성모) & 29 Finals (운모) chart
   - Listening Tone Recognition Mini-Quiz (1성~4성 구분 훈련)
   ============================================================ */

window.PronunciationView = (() => {
  let activeToneSet = 'ma'; // 'ma' | 'ba' | 'yi'
  let quizState = null;

  const TONE_SETS = {
    ma: {
      label: 'ma (마)',
      items: [
        { tone: 1, py: 'mā', cn: '妈', kr: '엄마', desc: '높고 평탄하게 (5→5)', audioId: 't_ma1', color: '#1cb0f6' },
        { tone: 2, py: 'má', cn: '麻', kr: '삼(마)', desc: '중간에서 위로 (3→5)', audioId: 't_ma2', color: '#58cc02' },
        { tone: 3, py: 'mǎ', cn: '马', kr: '말', desc: '낮게 내려갔다 올림 (2→1→4)', audioId: 't_ma3', color: '#ff9600' },
        { tone: 4, py: 'mà', cn: '骂', kr: '꾸짖다', desc: '높은 곳에서 뚝 (5→1)', audioId: 't_ma4', color: '#ff4b4b' }
      ]
    },
    ba: {
      label: 'ba (바)',
      items: [
        { tone: 1, py: 'bā', cn: '八', kr: '여덟(8)', desc: '높고 평탄하게 (5→5)', audioId: 't_ba1', color: '#1cb0f6' },
        { tone: 2, py: 'bá', cn: '拔', kr: '뽑다', desc: '중간에서 위로 (3→5)', audioId: 't_ba2', color: '#58cc02' },
        { tone: 3, py: 'bǎ', cn: '把', kr: '자루', desc: '낮게 내려갔다 올림 (2→1→4)', audioId: 't_ba3', color: '#ff9600' },
        { tone: 4, py: 'bà', cn: '爸', kr: '아빠', desc: '높은 곳에서 뚝 (5→1)', audioId: 't_ba4', color: '#ff4b4b' }
      ]
    },
    yi: {
      label: 'yi (이)',
      items: [
        { tone: 1, py: 'yī', cn: '一', kr: '하나(1)', desc: '높고 평탄하게 (5→5)', audioId: 't_yi1', color: '#1cb0f6' },
        { tone: 2, py: 'yí', cn: '姨', kr: '이모', desc: '중간에서 위로 (3→5)', audioId: 't_yi2', color: '#58cc02' },
        { tone: 3, py: 'yǐ', cn: '椅', kr: '의자', desc: '낮게 내려갔다 올림 (2→1→4)', audioId: 't_yi3', color: '#ff9600' },
        { tone: 4, py: 'yì', cn: '亿', kr: '억', desc: '높은 곳에서 뚝 (5→1)', audioId: 't_yi4', color: '#ff4b4b' }
      ]
    }
  };

  const INITIAL_GROUPS = [
    { group: '입술소리 (순음)', items: [
      { sym: 'b', tip: '뽀', audioId: 'i_b' }, { sym: 'p', tip: '포', audioId: 'i_p' },
      { sym: 'm', tip: '모', audioId: 'i_m' }, { sym: 'f', tip: '포(윗니·아랫입술)', audioId: 'i_f' }
    ]},
    { group: '혀끝소리 (설첨음)', items: [
      { sym: 'd', tip: '떠', audioId: 'i_d' }, { sym: 't', tip: '터', audioId: 'i_t' },
      { sym: 'n', tip: '너', audioId: 'i_n' }, { sym: 'l', tip: '러', audioId: 'i_l' }
    ]},
    { group: '혀뿌리소리 (설근음)', items: [
      { sym: 'g', tip: '꺼', audioId: 'i_g' }, { sym: 'k', tip: '커', audioId: 'i_k' },
      { sym: 'h', tip: '허', audioId: 'i_h' }
    ]},
    { group: '혓바닥소리 (설면음)', items: [
      { sym: 'j', tip: '지', audioId: 'i_j' }, { sym: 'q', tip: '치', audioId: 'i_q' },
      { sym: 'x', tip: '시', audioId: 'i_x' }
    ]},
    { group: '권설음 (혀 말아 올림)', items: [
      { sym: 'zh', tip: '즈(혀말기)', audioId: 'i_zh' }, { sym: 'ch', tip: '츠(혀말기)', audioId: 'i_ch' },
      { sym: 'sh', tip: '스(혀말기)', audioId: 'i_sh' }, { sym: 'r', tip: '르(혀말기)', audioId: 'i_r' }
    ]},
    { group: '설치음 (혀 평평하게)', items: [
      { sym: 'z', tip: '쯔', audioId: 'i_z' }, { sym: 'c', tip: '츠', audioId: 'i_c' },
      { sym: 's', tip: '쓰', audioId: 'i_s' }
    ]}
  ];

  const FINAL_GROUPS = [
    { group: '단운모 (6개)', items: [
      { sym: 'a', tip: '아', audioId: 'f_a' }, { sym: 'o', tip: '오', audioId: 'f_o' },
      { sym: 'e', tip: '어', audioId: 'f_e' }, { sym: 'i', tip: '이', audioId: 'f_i' },
      { sym: 'u', tip: '우', audioId: 'f_u' }, { sym: 'ü', tip: '위(입모으기)', audioId: 'f_v' }
    ]},
    { group: '복운모 · 비운모 (기본)', items: [
      { sym: 'ai', tip: '아이', audioId: 'f_ai' }, { sym: 'ei', tip: '에이', audioId: 'f_ei' },
      { sym: 'ao', tip: '아오', audioId: 'f_ao' }, { sym: 'ou', tip: '어우', audioId: 'f_ou' },
      { sym: 'an', tip: '안', audioId: 'f_an' }, { sym: 'en', tip: '언', audioId: 'f_en' },
      { sym: 'ang', tip: '앙', audioId: 'f_ang' }, { sym: 'eng', tip: '엉', audioId: 'f_eng' },
      { sym: 'ong', tip: '옹', audioId: 'f_ong' }
    ]},
    { group: 'i · u · ü 결합 운모', items: [
      { sym: 'ia', tip: '야', audioId: 'f_ia' }, { sym: 'ie', tip: '예', audioId: 'f_ie' },
      { sym: 'iao', tip: '야오', audioId: 'f_iao' }, { sym: 'iu', tip: '여우', audioId: 'f_iu' },
      { sym: 'ian', tip: '옌', audioId: 'f_ian' }, { sym: 'in', tip: '인', audioId: 'f_in' },
      { sym: 'iang', tip: '양', audioId: 'f_iang' }, { sym: 'ing', tip: '잉', audioId: 'f_ing' },
      { sym: 'ua', tip: '와', audioId: 'f_ua' }, { sym: 'uo', tip: '워', audioId: 'f_uo' },
      { sym: 'ui', tip: '웨이', audioId: 'f_ui' }, { sym: 'uan', tip: '완', audioId: 'f_uan' },
      { sym: 'un', tip: '원', audioId: 'f_un' }, { sym: 'üe', tip: '웨', audioId: 'f_ve' }
    ]}
  ];

  function toneSvg(tone, color) {
    const paths = {
      1: '<path d="M12 14 L88 14" stroke="' + color + '" stroke-width="5" stroke-linecap="round" fill="none"/>',
      2: '<path d="M14 42 Q50 30 86 14" stroke="' + color + '" stroke-width="5" stroke-linecap="round" fill="none"/>',
      3: '<path d="M12 36 Q42 54 88 22" stroke="' + color + '" stroke-width="5" stroke-linecap="round" fill="none"/>',
      4: '<path d="M14 12 Q52 28 86 48" stroke="' + color + '" stroke-width="5" stroke-linecap="round" fill="none"/>'
    };
    return `
      <svg viewBox="0 0 100 60" style="width:92px;height:48px;display:block;margin:6px auto;">
        <line x1="8" y1="12" x2="92" y2="12" stroke="#e2e8f0" stroke-dasharray="3 3"/>
        <line x1="8" y1="30" x2="92" y2="30" stroke="#e2e8f0" stroke-dasharray="3 3"/>
        <line x1="8" y1="48" x2="92" y2="48" stroke="#e2e8f0" stroke-dasharray="3 3"/>
        ${paths[tone]}
      </svg>
    `;
  }

  function render(container) {
    const tSet = TONE_SETS[activeToneSet];
    container.innerHTML = `
      <div class="pron-header">
        <div>
          <span class="wb-kicker">0과 · 교과서 16~27쪽 기초 다지기</span>
          <h1>🎵 중국어의 발음 &amp; 성조표</h1>
          <p>성조(1~4성)와 성모 21개 · 운모 29개를 언제든 눌러 원어민 발음으로 확인하고, 성조 듣기 훈련으로 귀를 틔워 보세요!</p>
        </div>
        <button class="duo-btn duo-btn-gold" onclick="PronunciationView.startToneQuiz()">🎯 성조 구분 미니 훈련</button>
      </div>

      <!-- 4 Tones Interactive Section -->
      <div class="dashboard-panel">
        <div class="panel-head">
          <h3>🎶 1. 중국어의 4성 (성조 높낮이 클릭 체험)</h3>
          <div class="toggle-bar" style="margin:0;">
            ${Object.entries(TONE_SETS).map(([k, v]) => `
              <button class="toggle-chip ${k === activeToneSet ? 'active' : ''}" onclick="PronunciationView.setToneSet('${k}')">${v.label}</button>
            `).join('')}
            <button class="audio-pill" onclick="PronunciationView.playAllTones()">▶ 1~4성 연속 듣기</button>
          </div>
        </div>
        <div class="tone-grid">
          ${tSet.items.map((it) => `
            <button class="tone-card" style="border-top:5px solid ${it.color};" onclick="AudioEngine.play('${it.audioId}', {btnEl:this})">
              <span class="tone-num" style="background:${it.color};">제${it.tone}성</span>
              ${toneSvg(it.tone, it.color)}
              <div class="tone-py">${it.py}</div>
              <div class="cn tone-cn">${it.cn} <small>(${it.kr})</small></div>
              <div class="tone-desc">${it.desc}</div>
            </button>
          `).join('')}
        </div>
      </div>

      <!-- Inline Tone Quiz Drawer (Hidden until started) -->
      <div id="toneQuizBox" class="dashboard-panel hidden" style="border-color:var(--duo-gold);background:#fffdf4;"></div>

      <!-- 21 Initials -->
      <div class="dashboard-panel">
        <div class="panel-head">
          <h3>🔤 2. 성모 21개 (자음 역할 · 클릭하면 발음 재생)</h3>
        </div>
        ${INITIAL_GROUPS.map((g) => `
          <div class="phonetic-group">
            <div class="phonetic-group-title">${g.group}</div>
            <div class="phonetic-grid">
              ${g.items.map((it) => `
                <button class="phonetic-btn" onclick="AudioEngine.play('${it.audioId}', {btnEl:this})">
                  <strong>${it.sym}</strong>
                  <span>${it.tip}</span>
                </button>
              `).join('')}
            </div>
          </div>
        `).join('')}
      </div>

      <!-- Finals -->
      <div class="dashboard-panel">
        <div class="panel-head">
          <h3>🗣️ 3. 운모 29개 (모음 역할 · 클릭하면 발음 재생)</h3>
        </div>
        ${FINAL_GROUPS.map((g) => `
          <div class="phonetic-group">
            <div class="phonetic-group-title">${g.group}</div>
            <div class="phonetic-grid">
              ${g.items.map((it) => `
                <button class="phonetic-btn final" onclick="AudioEngine.play('${it.audioId}', {btnEl:this})">
                  <strong>${it.sym}</strong>
                  <span>${it.tip}</span>
                </button>
              `).join('')}
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  function setToneSet(k) {
    activeToneSet = k;
    render(document.getElementById('mainContent'));
  }

  async function playAllTones() {
    const items = TONE_SETS[activeToneSet].items;
    for (const it of items) {
      await new Promise((resolve) => {
        const a = AudioEngine.play(it.audioId);
        if (!a) return resolve();
        a.onended = () => setTimeout(resolve, 350);
        a.onerror = () => resolve();
      });
    }
  }

  function startToneQuiz() {
    const pool = [...TONE_SETS.ma.items, ...TONE_SETS.ba.items, ...TONE_SETS.yi.items];
    // Pick 6 random tone questions
    const qs = [];
    for (let i = 0; i < 6; i++) {
      qs.push(pool[Math.floor(Math.random() * pool.length)]);
    }
    quizState = { qs, idx: 0, score: 0, answered: false };
    const box = document.getElementById('toneQuizBox');
    box.classList.remove('hidden');
    box.scrollIntoView({ behavior: 'smooth', block: 'center' });
    renderQuizStep();
  }

  function renderQuizStep() {
    const box = document.getElementById('toneQuizBox');
    if (!box || !quizState) return;
    if (quizState.idx >= quizState.qs.length) {
      const pct = Math.round((quizState.score / quizState.qs.length) * 100);
      const st = App.getState();
      st.xp += 15;
      AppStore.saveStudent(st);
      App.updateChrome();
      AudioEngine.sfxComplete();
      box.innerHTML = `
        <div style="text-align:center;padding:10px;">
          <h3 style="font-size:1.25rem;color:var(--duo-green-dark);">🎉 성조 훈련 완료! (${quizState.score} / ${quizState.qs.length} 정답 · ${pct}점 · +15 XP)</h3>
          <div style="margin-top:12px;display:flex;gap:10px;justify-content:center;">
            <button class="duo-btn duo-btn-gold" onclick="PronunciationView.startToneQuiz()">🔁 한 번 더 도전</button>
            <button class="duo-btn duo-btn-outline" onclick="document.getElementById('toneQuizBox').classList.add('hidden')">닫기</button>
          </div>
        </div>
      `;
      return;
    }

    const q = quizState.qs[quizState.idx];
    quizState.answered = false;
    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <strong>🎯 성조 듣기 훈련 (${quizState.idx + 1} / ${quizState.qs.length})</strong>
        <button class="toggle-chip" onclick="document.getElementById('toneQuizBox').classList.add('hidden')">닫기 ✕</button>
      </div>
      <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:14px;">
        <button class="audio-pill" onclick="AudioEngine.play('${q.audioId}', {btnEl:this})">🔊 발음 듣기</button>
        <button class="audio-pill turtle" onclick="AudioEngine.play('${q.audioId}', {slow:true, btnEl:this})">🐢 천천히</button>
        <span style="font-size:0.88rem;font-weight:800;color:var(--text-muted);">방금 들린 발음은 몇 성일까요?</span>
      </div>
      <div class="tone-grid">
        ${[1, 2, 3, 4].map((t) => `
          <button class="option-tile" id="tq_opt_${t}" style="padding:12px;" onclick="PronunciationView.answerToneQuiz(${t})">
            <strong style="font-size:1.1rem;">제${t}성</strong>
            <span style="font-size:0.78rem;color:var(--text-muted);">${t===1?'평탄 (ā)':t===2?'올림 (á)':t===3?'내렸다 올림 (ǎ)':'내림 (à)'}</span>
          </button>
        `).join('')}
      </div>
      <div id="tqFeedback" style="margin-top:12px;font-weight:800;font-size:0.9rem;"></div>
    `;
    setTimeout(() => AudioEngine.play(q.audioId), 180);
  }

  function answerToneQuiz(pick) {
    if (!quizState || quizState.answered) return;
    quizState.answered = true;
    const q = quizState.qs[quizState.idx];
    const ok = pick === q.tone;
    if (ok) { quizState.score++; AudioEngine.sfxCorrect(); } else { AudioEngine.sfxWrong(); }
    document.getElementById(`tq_opt_${q.tone}`)?.classList.add('correct-mark');
    if (!ok) document.getElementById(`tq_opt_${pick}`)?.classList.add('wrong-mark');
    const fb = document.getElementById('tqFeedback');
    fb.innerHTML = `
      <span style="color:${ok ? 'var(--duo-green-dark)' : 'var(--duo-red-dark)'};">
        ${ok ? '🎉 정답!' : '💡 아쉬워요!'} 정답은 <strong>제${q.tone}성 — ${q.py} (${q.cn}, ${q.kr})</strong>입니다.
      </span>
      <button class="duo-btn duo-btn-green" style="padding:7px 14px;font-size:0.82rem;margin-left:10px;" onclick="PronunciationView.nextToneQuiz()">다음 →</button>
    `;
  }

  function nextToneQuiz() {
    quizState.idx++;
    renderQuizStep();
  }

  return {
    render,
    setToneSet,
    playAllTones,
    startToneQuiz,
    answerToneQuiz,
    nextToneQuiz
  };
})();
