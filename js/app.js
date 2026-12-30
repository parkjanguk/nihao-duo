/* ============================================================
   Main Application Controller — Duolingo-Style Textbook App
   Unit 1 Full Prototype (6 Interactive Stepping-Stone Modules)
   ============================================================ */

window.App = (() => {
  let state = AppStore.loadStudent();
  let currentView = 'path';
  let activeUnitId = state.activeUnit || 1;
  let speechUnitId = 1;

  // Lesson Runner Session State
  let session = null;

  function getUnitMeta(uid = activeUnitId) {
    return TEXTBOOK_DATA.units.find((u) => u.id === uid) || TEXTBOOK_DATA.units[0];
  }

  function getUnitStages(uid = activeUnitId) {
    if (!state.unitStages) state.unitStages = {};
    if (!state.unitStages[uid]) {
      state.unitStages[uid] = { vocab: null, dialogue: null, grammar: null, speaking: null, game: null, workbook: null, assess: null };
    }
    return state.unitStages[uid];
  }

  function getUnitNodes(uid = activeUnitId) {
    if (uid === 1) return TEXTBOOK_DATA.lesson1.nodes;
    const ext = window.UNITS_EXT?.[uid];
    const appendixPage = 135 + uid;
    return [
      { id: 'vocab', stepNum: 1, title: '1. 단어 & 성조 트레이닝', sub: `핵심 단어 ${ext.words.length}개 · 암기 퀴즈`, icon: '🃏', color: 'green', xp: 25, offset: 'center', sideImg: ext.campusCards[0].img, sidePos: 'right' },
      { id: 'dialogue', stepNum: 2, title: '2. 읽어 보기 ➊·➋', sub: '본문 회화 듣기 · 역할극 · 이해 퀴즈', icon: '💬', color: 'blue', xp: 30, offset: 'left', sideImg: ext.dialogues[0].img, sidePos: 'right' },
      { id: 'grammar', stepNum: 3, title: '3. 이해하기 ➊·➋', sub: '핵심 어법 정리 · 미니 확인 문제', icon: '📘', color: 'purple', xp: 30, offset: 'right', sideImg: ext.grammarCards[0].img, sidePos: 'left' },
      { id: 'speaking', stepNum: 4, title: '4. 말해 보기 & 발음 따라 말하기', sub: '표현 교체 훈련 + AI 마이크 발음 평가', icon: '🎙️', color: 'orange', xp: 35, offset: 'left', sideImg: 'assets/images/custom_speaking_mic.svg', sidePos: 'right' },
      { id: 'game', stepNum: 5, title: `5. 써 보기 & ${ext.gameTitle.split(' ')[0]} 게임`, sub: '문장 배열 · 단원 퀴즈 챌린지', icon: '🔑', color: 'teal', xp: 40, offset: 'right', sideImg: 'assets/images/detective_start.png', sidePos: 'left' },
      { id: 'workbook', stepNum: 6, title: `6. 쓰기 연습 워크북 (부록 ${appendixPage}쪽)`, sub: '15단어 획순 애니메이션 · A4 인쇄', icon: '✍️', color: 'blue', xp: 35, offset: 'left', sideImg: 'assets/images/custom_workbook_calligraphy.png', sidePos: 'right', isWorkbookView: true },
      { id: 'assess', stepNum: 7, title: '7. 확인하기 평가 & 중국 문화', sub: `단원 평가 · ${getUnitMeta(uid).cultureTitle}`, icon: '🏆', color: 'gold', xp: 50, offset: 'center', sideImg: ext.culture.bannerImg, sidePos: 'right' }
    ];
  }

  function getWordsByScope(scope) {
    const collect = (ids) => {
      const arr = [];
      ids.forEach((uid) => {
        const list = uid === 1 ? TEXTBOOK_DATA.lesson1.words : (window.UNITS_EXT?.[uid]?.words || []);
        list.forEach((w) => arr.push({ ...w, unitId: uid }));
      });
      return arr;
    };
    if (scope === 'midterm') return collect([1, 2, 3, 4]);
    if (scope === 'final') return collect([5, 6, 7, 8]);
    if (scope === 'all') return collect([1, 2, 3, 4, 5, 6, 7, 8]);
    const m = /^u(\d+)$/.exec(scope || 'u1');
    return collect([m ? Number(m[1]) : 1]);
  }

  function setActiveUnit(uid) {
    activeUnitId = Number(uid) || 1;
    state.activeUnit = activeUnitId;
    AppStore.saveStudent(state);
    updateChrome();
    if (currentView === 'path') renderPathView(document.getElementById('mainContent'));
  }

  function init() {
    updateChrome();
    navigate('path');
  }

  function updateChrome() {
    document.getElementById('statStreak').textContent = state.streak || 1;
    document.getElementById('statXP').textContent = state.xp || 0;
    document.getElementById('statHearts').textContent = state.hearts ?? 5;
    document.getElementById('sidebarStudentName').textContent = `${state.name} (${state.studentId})`;
    document.getElementById('sidebarStudentClass').textContent = state.className;
    document.getElementById('sidebarAvatar').textContent = (state.name || '학').slice(0, 1);

    const uMeta = getUnitMeta(activeUnitId);
    const uStages = getUnitStages(activeUnitId);
    const railTitle = document.getElementById('railStudentTitle');
    if (railTitle) railTitle.textContent = `${state.name}님, 加油!`;
    const railSub = document.getElementById('railStudentSub');
    if (railSub) railSub.textContent = `${uMeta.title} ${uMeta.cn} 학습 중`;

    const pct = AppStore.calcCompletionPct(
      Object.fromEntries(Object.entries(uStages).map(([k, v]) => [k, v ? v.score : null]))
    );
    const pctEl = document.getElementById('railProgressPct');
    const fillEl = document.getElementById('railProgressFill');
    if (pctEl) pctEl.textContent = `${pct}%`;
    if (fillEl) fillEl.style.width = `${pct}%`;
    const ql = document.querySelector('.quest-label span');
    if (ql) ql.textContent = `${uMeta.title} 학습 진도`;

    renderQuests();
  }

  function renderQuests() {
    const qList = document.getElementById('railQuestList');
    if (!qList) return;
    const uStages = getUnitStages(activeUnitId);
    const quests = [
      { label: '단어 & 성조 트레이닝 완료', done: Boolean(uStages.vocab) },
      { label: '읽어 보기 ➊·➋ 회화 학습', done: Boolean(uStages.dialogue) },
      { label: 'AI 발음 따라 말하기 도전', done: Boolean(uStages.speaking) },
      { label: '쓰기 연습 워크북 연습', done: Boolean(uStages.workbook) },
      { label: '확인하기 평가 & 점수 제출', done: Boolean(uStages.assess) }
    ];
    qList.innerHTML = quests.map((q) => `
      <li class="quest-item ${q.done ? 'done' : ''}">
        <span class="quest-check">${q.done ? '✓' : ''}</span>
        <span>${q.label}</span>
      </li>
    `).join('');
  }

  function navigate(view) {
    currentView = view;
    AudioEngine.stop();
    window.scrollTo({ top: 0, behavior: 'instant' });
    document.body.classList.toggle('wide-view', view === 'teacher' || view === 'vocab' || view === 'speech' || view === 'workbook' || view === 'pronunciation');

    document.querySelectorAll('.nav-item, .mnav-item').forEach((el) => {
      el.classList.toggle('active', el.dataset.view === view);
    });

    const mc = document.getElementById('mainContent');
    if (view === 'path') renderPathView(mc);
    else if (view === 'pronunciation') PronunciationView.render(mc);
    else if (view === 'vocab') renderVocabView(mc);
    else if (view === 'speech') renderSpeechStudioView(mc);
    else if (view === 'workbook') WorkbookView.render(mc);
    else if (view === 'portfolio') renderPortfolioView(mc);
    else if (view === 'teacher') TeacherDashboard.render(mc);
  }

  // ==================== VIEW 1: DUOLINGO LEARNING PATH (ALL 8 UNITS) ====================
  function renderPathView(container) {
    const uMeta = getUnitMeta(activeUnitId);
    const ext = activeUnitId === 1 ? null : window.UNITS_EXT?.[activeUnitId];
    const uStages = getUnitStages(activeUnitId);
    const nodes = getUnitNodes(activeUnitId);
    const firstIncompleteIdx = nodes.findIndex((n) => !uStages[n.id]);
    const activeIdx = firstIncompleteIdx === -1 ? nodes.length - 1 : firstIncompleteIdx;
    const tCfg = AppStore.loadTeacherConfig();
    const examInfo = state.examAttempted?.[activeUnitId];
    const themeClass = ext ? ext.themeClass : 'unit-1';
    const pagesLabel = ext ? ext.pages : '교과서 28~39쪽';
    const heroAudio = ext ? ext.heroAudioId : 's_nihao';

    const cardsHtml = activeUnitId === 1 ? `
      <div class="campus-preview-strip">
        <div class="campus-card">
          <img src="assets/images/custom_campus_hello.png" alt="등굣길 인사" />
          <div class="campus-card-body">
            <div>
              <strong>교과서 28쪽 · 등굣길 인사</strong>
              <small>❶ Nǐ hǎo! (안녕!)</small>
            </div>
            <button class="audio-pill" onclick="AudioEngine.play('s_nihao', {btnEl:this})">🔊 듣기</button>
          </div>
        </div>
        <div class="campus-card">
          <img src="assets/images/custom_track_thanks_sorry.png" alt="운동장 감사와 사과" />
          <div class="campus-card-body">
            <div>
              <strong>교과서 29쪽 · 감사 &amp; 사과</strong>
              <small>❷ Xièxie! · ❸ Duìbuqǐ!</small>
            </div>
            <div class="audio-btn-group">
              <button class="audio-pill" onclick="AudioEngine.play('s_xiexie', {btnEl:this})">🔊 감사</button>
              <button class="audio-pill" onclick="AudioEngine.play('s_duibuqi', {btnEl:this})">🔊 사과</button>
            </div>
          </div>
        </div>
      </div>
    ` : `
      <div class="campus-preview-strip">
        ${ext.campusCards.map((c) => `
          <div class="campus-card">
            <img src="${c.img}" alt="${c.title}" style="object-fit:contain;background:#fafcff;" />
            <div class="campus-card-body">
              <div>
                <strong>${c.title}</strong>
                <small class="cn">${c.sub}</small>
              </div>
              <button class="audio-pill" onclick="AudioEngine.play('${c.audioId}', {btnEl:this})">${c.btnLabel}</button>
            </div>
          </div>
        `).join('')}
      </div>
    `;

    container.innerHTML = `
      <!-- Unit 0 Pronunciation Quick Banner -->
      <div class="unit0-strip" onclick="App.navigate('pronunciation')">
        <div style="display:flex;align-items:center;gap:12px;">
          <span class="unit0-icon">🎵</span>
          <div>
            <strong>0과 · 중국어의 발음 &amp; 성조표 (교과서 16~27쪽)</strong>
            <div style="font-size:0.78rem;color:var(--text-muted);font-weight:700;">4성 높낮이 · 성모 21개 · 운모 29개 클릭 발음 + 성조 구분 훈련</div>
          </div>
        </div>
        <span class="duo-btn duo-btn-outline" style="padding:7px 14px;font-size:0.8rem;">발음표 열기 →</span>
      </div>

      <!-- 1~8 Unit Quick Switcher Bar -->
      <div class="unit-switcher-bar">
        ${TEXTBOOK_DATA.units.map((u) => {
          const pct = AppStore.calcCompletionPct(
            Object.fromEntries(Object.entries(getUnitStages(u.id)).map(([k, v]) => [k, v ? v.score : null]))
          );
          return `
            <button class="unit-switch-btn ${u.id === activeUnitId ? 'active' : ''}" onclick="App.setActiveUnit(${u.id})">
              ${u.title}${pct > 0 ? ` · ${pct}%` : ''}
            </button>
          `;
        }).join('')}
      </div>

      ${tCfg.examMode ? `
        <div class="exam-banner active" style="margin-bottom:16px;">
          <div>
            <strong>🎯 현재 '형성평가 시험 모드'가 켜져 있습니다!</strong>
            <div style="font-size:0.78rem;">7번 [확인하기 평가]는 단원별 1회만 응시할 수 있으며, 제출 후 자동으로 교사 대시보드에 기록됩니다.</div>
          </div>
          ${examInfo ? `<span class="score-pill high">제출 완료 (${examInfo.score}점)</span>` : `<span class="score-pill mid">응시 대기</span>`}
        </div>
      ` : ''}

      <section class="unit-banner ${themeClass}">
        <div class="unit-banner-text">
          <span class="unit-kicker">${uMeta.title} · ${pagesLabel}</span>
          <h1><span class="cn">${uMeta.cn}</span></h1>
          <div class="unit-pinyin">${uMeta.pinyin}</div>
          <p class="unit-goal">🎯 ${uMeta.goal}</p>
          <div style="margin-top:12px;display:flex;flex-wrap:wrap;gap:8px;">
            <button class="duo-btn duo-btn-gold" style="padding:8px 14px;font-size:0.84rem;" onclick="AudioEngine.play('${heroAudio}', {btnEl:this})">🔊 핵심 표현 듣기</button>
            <button class="duo-btn duo-btn-outline" style="padding:8px 14px;font-size:0.84rem;" onclick="App.startLesson('${nodes[activeIdx].id}')">▶ 이어서 학습하기</button>
          </div>
        </div>
        <div class="unit-banner-art">
          <img src="${uMeta.badge}" alt="${uMeta.title} 삽화" class="unit-banner-img" />
        </div>
      </section>

      ${cardsHtml}

      <section class="path-container">
        ${nodes.map((n, idx) => {
          const st = uStages[n.id];
          const isCurrent = idx === activeIdx;
          const offsetClass = n.offset === 'left' ? 'offset-left' : n.offset === 'right' ? 'offset-right' : '';
          return `
            <div class="path-node-row ${offsetClass}">
              <div class="path-node-wrap">
                ${isCurrent ? `<div class="start-bubble">${st ? '다시 복습!' : '여기부터 시작!'}</div>` : ''}
                <button class="path-node-btn ${n.color} ${st ? 'completed' : ''}" onclick="App.startLesson('${n.id}')">
                  <span>${n.icon}</span>
                </button>
                <div class="path-node-label">
                  <strong>${n.title}</strong>
                  <span>${n.sub}</span><br/>
                  ${st ? `<span class="path-node-score">최고 ${st.score}점 · +${n.xp} XP</span>` : `<span style="font-size:0.72rem;color:var(--duo-blue-dark);font-weight:800;">+${n.xp} XP</span>`}
                </div>
              </div>
              <img src="${n.sideImg}" alt="${n.title}" class="path-side-illust ${n.sidePos === 'left' ? 'side-left' : 'side-right'}" />
            </div>
          `;
        }).join('')}
      </section>

      <section class="roadmap-section">
        <div class="roadmap-header">
          <h2>📚 천재교과서 전체 8개 단원 바로가기 (클릭하여 단원 이동)</h2>
          <span class="roadmap-badge" style="background:var(--duo-green-light);color:var(--duo-green-dark);">전 단원 1~8과 개방 완료!</span>
        </div>
        <div class="roadmap-grid">
          ${TEXTBOOK_DATA.units.map((u) => {
            const pct = AppStore.calcCompletionPct(
              Object.fromEntries(Object.entries(getUnitStages(u.id)).map(([k, v]) => [k, v ? v.score : null]))
            );
            return `
              <div class="unit-preview-card" style="opacity:1;${u.id === activeUnitId ? 'border-color:var(--duo-green);background:#f0fdf4;' : 'background:#fff;'}" onclick="App.setActiveUnit(${u.id}); window.scrollTo({top:0,behavior:'smooth'});">
                <img src="${u.badge}" alt="${u.title} 삽화" />
                <div class="unit-preview-info">
                  <h4>${u.title} <span class="cn-title">${u.cn}</span></h4>
                  <p>${u.kr}</p>
                  <p style="font-size:0.7rem;color:#64748b;">문화: ${u.cultureTitle}</p>
                  <span class="lock-pill" style="background:${pct===100?'var(--duo-green-light)':u.id===activeUnitId?'var(--duo-blue-light)':'#f1f5f9'};color:${pct===100?'var(--duo-green-dark)':u.id===activeUnitId?'var(--duo-blue-dark)':'#475569'};">
                    ${u.id === activeUnitId ? '▶ 현재 학습 중' : pct > 0 ? `진도 ${pct}%` : '학습 시작 →'}
                  </span>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </section>
    `;
  }

  // ==================== VIEW 2: VOCAB FLASHCARDS + MULTI-UNIT SEARCH + TOOLS ====================
  let vocabSearch = '';
  let vocabScope = 'all';

  function renderVocabView(container) {
    const allWords = getWordsByScope(vocabScope);
    const q = vocabSearch.trim().toLowerCase();
    const words = allWords.filter((w) => {
      if (!q) return true;
      return w.cn.includes(q) || w.py.toLowerCase().includes(q) || w.kr.toLowerCase().includes(q);
    });

    container.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;">
        <div>
          <h1 style="font-size:1.55rem;font-weight:900;">🃏 전 단원 중국어 단어장 (${words.length} / ${allWords.length}개)</h1>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="duo-btn duo-btn-gold" onclick="VocabTools.openMatchGame('${vocabScope}')">⚡ 60초 짝맞추기${state.matchBest ? ` (최고 ${state.matchBest}쌍)` : ''}</button>
          <button class="duo-btn duo-btn-blue" onclick="VocabTools.openPrintVocabQuiz('${vocabScope}')">📝 A4 단어 시험지</button>
          <button class="duo-btn duo-btn-green" onclick="App.startLesson('vocab')">▶ 현재 단원 퀴즈</button>
        </div>
      </div>

      <!-- Search & Exam Scope Bar -->
      <div class="vocab-toolbar">
        <input type="text" class="input-field" style="flex:1;min-width:200px;" placeholder="🔍 1~8과 통합 어휘 검색 (한자 · 한어병음 · 한국어 뜻)..." value="${vocabSearch}" oninput="App.setVocabSearch(this.value)" />
        <select class="input-field" onchange="App.setVocabScope(this.value)">
          <option value="all" ${vocabScope==='all'?'selected':''}>🌍 전 단원 (1~8과 전체)</option>
          <option value="midterm" ${vocabScope==='midterm'?'selected':''}>📚 중간고사 범위 (1~4과)</option>
          <option value="final" ${vocabScope==='final'?'selected':''}>📚 기말고사 범위 (5~8과)</option>
          ${TEXTBOOK_DATA.units.map((u) => `<option value="u${u.id}" ${vocabScope===`u${u.id}`?'selected':''}>📘 ${u.title} ${u.cn}</option>`).join('')}
        </select>
        <button class="toggle-chip active" id="vHidePy" onclick="App.toggleVocabMask('py', this)">병음 보이기</button>
        <button class="toggle-chip active" id="vHideKr" onclick="App.toggleVocabMask('kr', this)">뜻 보이기</button>
      </div>

      <div class="vocab-grid" id="vocabGrid">
        ${words.length ? words.map((w) => `
          <div class="vocab-card">
            <div>
              <span style="font-size:0.7rem;font-weight:800;color:var(--duo-teal);background:#ecfdf5;padding:2px 8px;border-radius:999px;">제${w.unitId}과 · ${w.tag}</span>
              <div class="vocab-cn" style="margin-top:6px;">${w.cn}</div>
              <div class="vocab-py v-py">${w.py}</div>
              <div class="vocab-kr v-kr">${w.kr}</div>
            </div>
            <div class="audio-btn-group">
              <button class="audio-pill" onclick="AudioEngine.play('${w.id}', {btnEl:this, fallbackText:'${w.cn}'})">🔊 듣기</button>
              <button class="audio-pill turtle" onclick="AudioEngine.play('${w.id}', {slow:true, btnEl:this, fallbackText:'${w.cn}'})">🐢</button>
            </div>
          </div>
        `).join('') : `<p style="color:var(--text-muted);padding:20px;">"${vocabSearch}"에 해당하는 단어를 찾지 못했습니다.</p>`}
      </div>
    `;
  }

  function setVocabSearch(val) {
    vocabSearch = val;
    renderVocabView(document.getElementById('mainContent'));
  }

  function setVocabScope(val) {
    vocabScope = val;
    renderVocabView(document.getElementById('mainContent'));
  }

  function toggleVocabMask(type, btn) {
    btn.classList.toggle('active');
    const show = btn.classList.contains('active');
    btn.textContent = type === 'py' ? (show ? '병음 보이기' : '병음 숨김 중') : (show ? '뜻 보이기' : '뜻 숨김 중');
    document.querySelectorAll(type === 'py' ? '.v-py' : '.v-kr').forEach((el) => {
      el.style.visibility = show ? 'visible' : 'hidden';
    });
  }

  // ==================== VIEW 3: STANDALONE SPEECH STUDIO (ALL 8 UNITS) ====================
  function getSpeakingItemsForUnit(uid) {
    return uid === 1 ? TEXTBOOK_DATA.lesson1.speakingItems : (window.UNITS_EXT?.[uid]?.speakingItems || []);
  }

  function setSpeechUnit(uid) {
    speechUnitId = Number(uid) || 1;
    renderSpeechStudioView(document.getElementById('mainContent'));
  }

  function renderSpeechStudioView(container) {
    const items = getSpeakingItemsForUnit(speechUnitId);
    const uMeta = getUnitMeta(speechUnitId);
    const supported = AudioEngine.isSpeechRecognitionSupported();

    container.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-bottom:14px;">
        <div>
          <h1 style="font-size:1.55rem;font-weight:900;">🎙️ 발음 따라 말하기 스튜디오 (${uMeta.title})</h1>
          <p style="color:var(--text-muted);font-size:0.88rem;">
            원어민 음성을 먼저 듣고 마이크 버튼을 눌러 중국어로 따라 말해 보세요.
            ${supported ? '<strong style="color:var(--duo-green-dark);">● AI 중국어 음성인식 사용 가능</strong>' : '<strong style="color:var(--duo-orange);">● 이 브라우저는 자가 발음 체크 모드로 동작합니다 (Chrome/Edge 권장)</strong>'}
          </p>
        </div>
        <button class="duo-btn duo-btn-orange" onclick="App.setActiveUnit(${speechUnitId}); App.startLesson('speaking')">▶ ${uMeta.title} 말하기 코스</button>
      </div>

      <div class="unit-switcher-bar">
        ${TEXTBOOK_DATA.units.map((u) => `
          <button class="unit-switch-btn ${u.id === speechUnitId ? 'active' : ''}" onclick="App.setSpeechUnit(${u.id})">${u.title}</button>
        `).join('')}
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(310px,1fr));gap:16px;">
        ${items.map((it) => {
          const best = state.speechHistory[it.id];
          return `
            <div class="speech-box" id="studio_${it.id}">
              <img src="${it.img}" alt="${it.kr}" class="speech-illust" style="max-height:120px;" />
              <div style="font-size:0.74rem;font-weight:800;color:var(--duo-teal);">${it.hint}</div>
              <div class="speech-target-cn" style="font-size:1.75rem;">${it.cn}</div>
              <div class="speech-target-py">${it.py}</div>
              <div class="speech-target-kr">${it.kr}</div>
              <div class="audio-btn-group" style="justify-content:center;">
                <button class="audio-pill" onclick="AudioEngine.play('${it.audioId}', {btnEl:this, fallbackText:'${it.cn}'})">🔊 원어민 듣기</button>
                <button class="audio-pill turtle" onclick="AudioEngine.play('${it.audioId}', {slow:true, btnEl:this, fallbackText:'${it.cn}'})">🐢 천천히</button>
              </div>
              <button class="mic-btn" id="mic_${it.id}" style="width:66px;height:66px;font-size:1.6rem;" onclick="App.runStudioMic('${it.id}')">🎙️</button>
              <div id="res_${it.id}" style="font-size:0.84rem;font-weight:800;color:${best ? 'var(--duo-green-dark)' : 'var(--text-muted)'};">
                ${best ? `🏆 최고 발음 점수: ${best}점` : '마이크를 누르고 중국어로 말해 보세요!'}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  function runStudioMic(itemId) {
    const it = getSpeakingItemsForUnit(speechUnitId).find((x) => x.id === itemId);
    if (!it) return;
    const btn = document.getElementById(`mic_${itemId}`);
    const resEl = document.getElementById(`res_${itemId}`);

    if (!AudioEngine.isSpeechRecognitionSupported()) {
      // Graceful fallback
      state.speechHistory[itemId] = 90;
      AppStore.saveStudent(state);
      AudioEngine.sfxCorrect();
      resEl.innerHTML = `✅ 따라 말하기 완료! (자가 연습 90점 기록)`;
      resEl.style.color = 'var(--duo-green-dark)';
      return;
    }

    AudioEngine.startRecognition({
      targetCn: it.cn,
      acceptList: it.accept,
      onStart: () => {
        if (btn) btn.classList.add('listening');
        if (resEl) { resEl.textContent = '🔴 듣고 있어요... 지금 중국어로 말해 보세요!'; resEl.style.color = 'var(--duo-red)'; }
      },
      onResult: ({ transcript, score }) => {
        const finalScore = Math.max(score, 55);
        state.speechHistory[itemId] = Math.max(state.speechHistory[itemId] || 0, finalScore);
        state.xp += 5;
        // Update speaking stage average if user practiced in studio
        const vals = Object.values(state.speechHistory);
        const avg = Math.round(vals.reduce((a, b) => a + b, 0) / vals.length);
        state.stages.speaking = { score: Math.max(state.stages.speaking?.score || 0, avg), updatedAt: Date.now() };
        AppStore.saveStudent(state);
        updateChrome();

        if (finalScore >= 75) AudioEngine.sfxCorrect(); else AudioEngine.sfxWrong();
        const msg = finalScore >= 90 ? '太棒了! 완벽해요!' : finalScore >= 75 ? '很好! 아주 잘했어요!' : '조금만 더 또렷하게 말해 볼까요?';
        if (resEl) {
          resEl.innerHTML = `인식됨: <strong class="cn">"${transcript}"</strong> · <strong>${finalScore}점</strong> (${msg})`;
          resEl.style.color = finalScore >= 75 ? 'var(--duo-green-dark)' : 'var(--duo-orange)';
        }
      },
      onError: (err) => {
        if (resEl) {
          resEl.innerHTML = `마이크 권한이 없거나 음성이 들리지 않았어요. <button class="toggle-chip active" style="margin-left:6px;" onclick="App.selfPassStudio('${itemId}')">따라 말했어요 (자가체크)</button>`;
          resEl.style.color = 'var(--text-muted)';
        }
      },
      onEnd: () => {
        if (btn) btn.classList.remove('listening');
      }
    });
  }

  function selfPassStudio(itemId) {
    state.speechHistory[itemId] = Math.max(state.speechHistory[itemId] || 0, 88);
    state.xp += 5;
    AppStore.saveStudent(state);
    updateChrome();
    AudioEngine.sfxCorrect();
    const resEl = document.getElementById(`res_${itemId}`);
    if (resEl) {
      resEl.textContent = '✅ 따라 말하기 자가 체크 완료! (88점 기록)';
      resEl.style.color = 'var(--duo-green-dark)';
    }
  }

  // ==================== VIEW 4: PORTFOLIO & WRONG NOTES ====================
  function renderPortfolioView(container) {
    const wrongs = state.wrongNotes || [];
    container.innerHTML = `
      <h1 style="font-size:1.55rem;font-weight:900;margin-bottom:16px;">📒 나의 오답 노트 &amp; 핵심 표현 한마디</h1>

      <div class="dashboard-panel" style="border-color:#86efac;background:linear-gradient(135deg,#f0fdf4,#ffffff);">
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px;">
          <img src="assets/images/mascot_pandas.png" alt="판다" style="width:68px;height:58px;object-fit:contain;" />
          <div>
            <h3 style="font-size:1.05rem;font-weight:900;">✍️ 교과서 28쪽 · 제1과 핵심 표현 한마디</h3>
            <p style="font-size:0.84rem;color:var(--text-muted);">만났을 때 하는 인사 표현을 직접 써 보고 저장하면 교사 대시보드에도 반영됩니다.</p>
          </div>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:10px;">
          <div class="form-group" style="margin:0;">
            <label>한자 (예: 你好!)</label>
            <input id="coreHanziInput" type="text" placeholder="你 ___ !" value="${state.corePhrase.hanzi || ''}" />
          </div>
          <div class="form-group" style="margin:0;">
            <label>한어병음 (예: Nǐ hǎo!)</label>
            <input id="corePinyinInput" type="text" placeholder="Nǐ ___ !" value="${state.corePhrase.pinyin || ''}" />
          </div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <button class="duo-btn duo-btn-green" onclick="App.saveCorePhrase()">💾 한마디 저장하기</button>
          <button class="toggle-chip" onclick="document.getElementById('coreHanziInput').value='你好!';document.getElementById('corePinyinInput').value='Nǐ hǎo!';">예시 채우기 (你好!)</button>
          <button class="toggle-chip" onclick="document.getElementById('coreHanziInput').value='早上好!';document.getElementById('corePinyinInput').value='Zǎoshang hǎo!';">예시 채우기 (早上好!)</button>
        </div>
      </div>

      <div class="dashboard-panel">
        <div class="panel-head">
          <h3>❌ 오답 복습 노트 (${wrongs.length}개)</h3>
          ${wrongs.length ? `<button class="duo-btn duo-btn-outline" style="padding:7px 12px;font-size:0.8rem;" onclick="App.clearWrongNotes()">모두 비우기</button>` : ''}
        </div>
        ${wrongs.length ? `
          <div style="display:flex;flex-direction:column;gap:10px;">
            ${wrongs.map((w) => `
              <div style="border:2px solid #fecaca;background:#fff5f5;border-radius:14px;padding:12px 16px;display:flex;align-items:center;justify-content:space-between;gap:12px;">
                <div>
                  <span style="font-size:0.72rem;font-weight:800;color:var(--duo-red);">${w.prompt || '오답 문항'}</span>
                  <div class="cn" style="font-size:1.3rem;font-weight:900;">${w.cn} <span style="font-size:0.95rem;color:var(--duo-blue-dark);">${w.py || ''}</span></div>
                  <div style="font-size:0.84rem;color:var(--text-muted);font-weight:700;">${w.kr || ''}</div>
                </div>
                ${w.audioId ? `<button class="audio-pill" onclick="AudioEngine.play('${w.audioId}', {btnEl:this})">🔊 다시 듣기</button>` : ''}
              </div>
            `).join('')}
          </div>
        ` : `<p style="color:var(--text-muted);font-size:0.9rem;padding:16px 0;">아직 틀린 문제가 없어요! 학습 코스를 진행하면 틀린 문제가 자동으로 이곳에 모입니다.</p>`}
      </div>
    `;
  }

  function saveCorePhrase() {
    const hanzi = (document.getElementById('coreHanziInput')?.value || '').trim();
    const pinyin = (document.getElementById('corePinyinInput')?.value || '').trim();
    state.corePhrase = { hanzi, pinyin };
    state.xp += 10;
    AppStore.saveStudent(state);
    updateChrome();
    AudioEngine.sfxCorrect();
    showToast('✍️ 핵심 표현 한마디가 저장되었습니다! (+10 XP)');
  }

  function clearWrongNotes() {
    state.wrongNotes = [];
    AppStore.saveStudent(state);
    renderPortfolioView(document.getElementById('mainContent'));
    showToast('오답 노트를 비웠습니다.');
  }

  // ==================== DUOLINGO LESSON RUNNER (ALL 6 NODES) ====================
  function buildLessonSteps(nodeId) {
    const L1 = TEXTBOOK_DATA.lesson1;

    if (nodeId === 'vocab') {
      return [
        {
          type: 'mcq',
          kicker: '단원 도입 · 교과서 28쪽',
          title: '잘 듣고, 알맞은 성조가 표기된 인사를 고르세요.',
          audioId: 's_nihao',
          img: 'assets/images/custom_campus_hello.png',
          options: [
            { cn: '你好!', py: 'Nǐ hǎo!', kr: '제3성 + 제3성' },
            { cn: '你好!', py: 'Nī hāo!', kr: '제1성 + 제1성' },
            { cn: '你好!', py: 'Nì hào!', kr: '제4성 + 제4성' },
            { cn: '你好!', py: 'Ní háo!', kr: '제2성 + 제2성' }
          ],
          answer: 0,
          explain: '你好는 본래 제3성(nǐ) + 제3성(hǎo)으로 표기합니다! (실제 발음은 앞이 제2성처럼)',
          wrongItem: { cn: '你好!', py: 'Nǐ hǎo!', kr: '안녕!', audioId: 's_nihao', prompt: '단원 도입 성조' }
        },
        {
          type: 'mcq',
          kicker: '단원 도입 · 교과서 29쪽',
          title: '잘 듣고, “고마워!”에 해당하는 올바른 성조를 고르세요.',
          audioId: 's_xiexie',
          img: 'assets/images/l1_read2_thanks.png',
          options: [
            { cn: '谢谢!', py: 'Xiēxie!' },
            { cn: '谢谢!', py: 'Xièxie!' },
            { cn: '谢谢!', py: 'Xiěxie!' },
            { cn: '谢谢!', py: 'Xiéxie!' }
          ],
          answer: 1,
          explain: '谢谢는 제4성 + 경성(Xièxie)입니다.',
          wrongItem: { cn: '谢谢!', py: 'Xièxie!', kr: '고맙다', audioId: 's_xiexie', prompt: '단원 도입 성조' }
        },
        {
          type: 'mcq',
          kicker: '단원 도입 · 교과서 29쪽',
          title: '잘 듣고, “미안해!”에 해당하는 올바른 성조를 고르세요.',
          audioId: 's_duibuqi',
          img: 'assets/images/l1_read2_sorry.png',
          options: [
            { cn: '对不起!', py: 'Duìbuqǐ!' },
            { cn: '对不起!', py: 'Duībuqí!' },
            { cn: '对不起!', py: 'Duǐbuqì!' },
            { cn: '对不起!', py: 'Duíbuqī!' }
          ],
          answer: 0,
          explain: '对不起는 Duìbuqǐ(4성·경성·3성)입니다.',
          wrongItem: { cn: '对不起!', py: 'Duìbuqǐ!', kr: '미안하다', audioId: 's_duibuqi', prompt: '단원 도입 성조' }
        },
        {
          type: 'mcq',
          kicker: '암기 트레이닝 · 어휘 듣기',
          title: '들려주는 단어를 듣고 알맞은 뜻을 고르세요.',
          audioId: 'w_mingtian',
          options: [
            { cn: '昨天', kr: '어제' },
            { cn: '明天', py: 'míngtiān', kr: '내일' },
            { cn: '早上', py: 'zǎoshang', kr: '아침' },
            { cn: '晚上', py: 'wǎnshang', kr: '저녁, 밤' }
          ],
          answer: 1,
          explain: '明天(míngtiān)은 ‘내일’이라는 뜻입니다.',
          wrongItem: { cn: '明天', py: 'míngtiān', kr: '내일', audioId: 'w_mingtian', prompt: '어휘 듣기' }
        },
        {
          type: 'mcq',
          kicker: '암기 트레이닝 · 어휘 확인',
          title: '‘여러분, 모두’를 뜻하는 중국어 단어는?',
          audioId: 'w_dajia',
          options: [
            { cn: '大家', py: 'dàjiā' },
            { cn: '老师', py: 'lǎoshī' },
            { cn: '同学', py: 'tóngxué' },
            { cn: '妈妈', py: 'māma' }
          ],
          answer: 0,
          explain: '大家(dàjiā)는 ‘여러분, 모두’를 뜻합니다. 大家好!(여러분 안녕하세요!)',
          wrongItem: { cn: '大家', py: 'dàjiā', kr: '여러분, 모두', audioId: 'w_dajia', prompt: '어휘 뜻' }
        },
        {
          type: 'mcq',
          kicker: '암기 트레이닝 · 어휘 확인',
          title: '‘잘 가, 또 보자’를 뜻하는 작별 인사는?',
          audioId: 'w_zaijian',
          img: 'assets/images/l1_read1_bye.png',
          options: [
            { cn: '没关系', py: 'méi guānxi' },
            { cn: '不客气', py: 'bú kèqi' },
            { cn: '再见', py: 'zàijiàn' },
            { cn: '不好意思', py: 'bù hǎoyìsi' }
          ],
          answer: 2,
          explain: '再见(zàijiàn)은 헤어질 때 하는 가장 기본적인 작별 인사입니다.',
          wrongItem: { cn: '再见', py: 'zàijiàn', kr: '잘 가, 또 보자', audioId: 'w_zaijian', prompt: '작별 어휘' }
        }
      ];
    }

    if (nodeId === 'dialogue') {
      const steps = [];
      L1.dialogues.forEach((d) => {
        steps.push({ type: 'dialogue_study', dialogue: d });
        steps.push({
          type: 'mcq',
          kicker: '본문 이해 확인',
          title: d.quiz.q,
          img: d.img,
          audioId: d.lines[1].audioId,
          options: d.quiz.options.map((txt) => ({ py: txt })),
          answer: d.quiz.answer,
          explain: d.quiz.explain,
          wrongItem: { cn: d.lines[1].cn, py: d.lines[1].py, kr: d.lines[1].kr, audioId: d.lines[1].audioId, prompt: d.title }
        });
      });
      return steps;
    }

    if (nodeId === 'grammar') {
      return [
        {
          type: 'grammar_info',
          kicker: '이해하기 ➊ · 어법 1',
          title: '대상/시간 + 好(hǎo) 인사 표현',
          img: 'assets/images/l1_gram1_classroom.png',
          img2: 'assets/images/l1_gram1_sunmoon.png',
          tip: '‘你好吗(Nǐ hǎo ma)?’는 서로 잘 아는 사이에 “잘 지냈니?”라고 안부를 물을 때 사용해요.',
          examples: [
            { label: '대상 + 好', cn: '大家好!', py: 'Dàjiā hǎo!', kr: '여러분 안녕하세요!', audioId: 's_dajiahao' },
            { label: '대상 + 好', cn: '老师好!', py: 'Lǎoshī hǎo!', kr: '선생님 안녕하세요!', audioId: 's_laoshihao' },
            { label: '시간 + 好', cn: '早上好!', py: 'Zǎoshang hǎo!', kr: '(아침 인사) 안녕!', audioId: 's_zaoshanghao' },
            { label: '시간 + 好', cn: '晚上好!', py: 'Wǎnshang hǎo!', kr: '(저녁 인사) 안녕!', audioId: 's_wanshanghao' }
          ]
        },
        {
          type: 'grammar_pronouns',
          kicker: '이해하기 ➊ · 어법 2',
          title: '인칭 대명사 8종 (삽화를 눌러 소리를 들어 보세요!)',
          pronouns: L1.pronouns
        },
        {
          type: 'mcq',
          kicker: '이해하기 ➊ · 미니 확인',
          title: '‘선생님 안녕하세요!’를 한어병음으로 바르게 완성하면?',
          audioId: 's_laoshihao',
          img: 'assets/images/l1_gram1_classroom.png',
          options: [
            { py: 'Lǎoshī hǎo!' },
            { py: 'Lǎoshī zàijiàn!' },
            { py: 'Dàjiā hǎo!' },
            { py: 'Wǎnshang hǎo!' }
          ],
          answer: 0,
          explain: '대상(老师 lǎoshī) + 好(hǎo) → Lǎoshī hǎo!',
          wrongItem: { cn: '老师好!', py: 'Lǎoshī hǎo!', kr: '선생님 안녕하세요!', audioId: 's_laoshihao', prompt: '이해하기 1' }
        },
        {
          type: 'grammar_info',
          kicker: '이해하기 ➋ · 어법 1 & 2',
          title: '감사·사과 표현 & 不(bù)의 성조 변화',
          img: 'assets/images/l1_gram2_subway_sorry.png',
          img2: 'assets/images/l1_gram2_door_buxie.png',
          tip: '핵심 규칙! 不(bù, 4성) 뒤에 제4성이 오면 不는 제2성(bú)으로 바뀝니다! 예: 不客气(Bú kèqi), 不谢(Bú xiè)',
          examples: [
            { label: '감사 표현', cn: '谢谢老师!', py: 'Xièxie lǎoshī!', kr: '선생님 감사합니다!', audioId: 's_xiexielaoshi' },
            { label: '가벼운 사과', cn: '不好意思!', py: 'Bù hǎoyìsi!', kr: '미안해! (실례합니다)', audioId: 's_buhaoyisi' },
            { label: '대답', cn: '没事儿。', py: 'Méishìr.', kr: '괜찮아.', audioId: 's_meishir' },
            { label: '不 성조 변화', cn: '不谢。', py: 'Bú xiè.', kr: '천만에.', audioId: 's_buxie' },
            { label: '발음 연습', cn: '一不做，二不休。', py: 'Yī bú zuò, èr bù xiū.', kr: '일단 시작한 일은 쉬지 않고 열심히 한다.', audioId: 's_yibuzuo' }
          ]
        },
        {
          type: 'mcq',
          kicker: '이해하기 ➋ · 성조 변화 체크',
          title: '교과서 33쪽 문제: ‘不客气’의 不 성조를 바르게 표기한 것은?',
          audioId: 's_bukeqi',
          img: 'assets/images/l1_gram2_door_buxie.png',
          options: [
            { cn: '不客气', py: 'bù kèqi (4성 그대로)' },
            { cn: '不客气', py: 'bú kèqi (2성으로 변화!)' }
          ],
          answer: 1,
          explain: '뒤에 오는 客(kè)가 제4성이므로 不는 제2성(bú)으로 변해 bú kèqi가 됩니다!',
          wrongItem: { cn: '不客气', py: 'Bú kèqi.', kr: '천만에요 (不+4성→2성)', audioId: 's_bukeqi', prompt: '不 성조 변화' }
        },
        {
          type: 'mcq',
          kicker: '이해하기 ➋ · 성조 변화 체크',
          title: '교과서 33쪽 문제: ‘不好意思’의 不 성조를 바르게 표기한 것은?',
          audioId: 's_buhaoyisi',
          img: 'assets/images/l1_gram2_subway_sorry.png',
          options: [
            { cn: '不好意思', py: 'bù hǎoyìsi (4성 그대로!)' },
            { cn: '不好意思', py: 'bú hǎoyìsi (2성으로 변화)' }
          ],
          answer: 0,
          explain: '뒤에 오는 好(hǎo)가 제3성이므로 不는 원래 성조 그대로 제4성(bù)입니다!',
          wrongItem: { cn: '不好意思', py: 'Bù hǎoyìsi!', kr: '미안해 (不+3성→4성 유지)', audioId: 's_buhaoyisi', prompt: '不 성조 변화' }
        }
      ];
    }

    if (nodeId === 'speaking') {
      // Pick 5 key textbook speaking drills from 말해 보기 1 & 2
      return [
        L1.speakingItems[0],
        L1.speakingItems[1],
        L1.speakingItems[3],
        L1.speakingItems[4],
        L1.speakingItems[6]
      ].map((it) => ({ type: 'speech_step', item: it }));
    }

    if (nodeId === 'game') {
      return [
        {
          type: 'builder',
          kicker: '써 보기 1 · 교과서 35쪽',
          title: '잘 듣고, “잘 가!”를 완성할 발음 조각을 순서대로 눌러 보세요.',
          audioId: 's_zaijian',
          promptSuffix: ' jiàn! (잘 가!)',
          tokens: ['z', 'zh', 'ái', 'ài'],
          answer: ['z', 'ài'],
          explain: 'z + ài + jiàn → Zàijiàn! (잘 가!)',
          wrongItem: { cn: '再见!', py: 'Zàijiàn!', kr: '잘 가!', audioId: 's_zaijian', prompt: '써 보기 1' }
        },
        {
          type: 'builder',
          kicker: '써 보기 1 · 교과서 35쪽',
          title: '잘 듣고, “천만에.”를 완성할 발음 조각을 순서대로 눌러 보세요.',
          audioId: 's_bukeqi',
          promptSuffix: ' kèqi. (천만에.)',
          tokens: ['b', 'p', 'ù', 'ú'],
          answer: ['b', 'ú'],
          explain: '客(kè)가 4성이므로 b + ú → Bú kèqi. (천만에.)',
          wrongItem: { cn: '不客气。', py: 'Bú kèqi.', kr: '천만에.', audioId: 's_bukeqi', prompt: '써 보기 1' }
        },
        {
          type: 'builder',
          kicker: '써 보기 2 · 잠금 화면 풀기',
          title: '“아침 인사(早上好!)”의 한어병음을 순서대로 연결해 잠금을 풀어 보세요!',
          audioId: 's_zaoshanghao',
          promptSuffix: ' ! (아침 인사)',
          tokens: ['zǎoshang', 'wǎnshang', 'nín', 'hǎo'],
          answer: ['zǎoshang', 'hǎo'],
          explain: '早上(zǎoshang, 아침) + 好(hǎo, 안녕) → Zǎoshang hǎo!',
          wrongItem: { cn: '早上好!', py: 'Zǎoshang hǎo!', kr: '(아침 인사) 안녕!', audioId: 's_zaoshanghao', prompt: '써 보기 2' }
        },
        {
          type: 'escape_game',
          kicker: '함께 해 보기 · 교과서 36쪽',
          title: '好! 好! 好! 탈출왕 (10개 열쇠 획득 도전!)',
          questions: L1.escapeQuestions
        }
      ];
    }

    if (nodeId === 'assess') {
      return [
        {
          type: 'mcq',
          kicker: '확인하기 1 · 듣기 평가 (교과서 37쪽)',
          title: '잘 듣고, 들려주는 인사에 해당하는 그림을 고르세요.',
          audioId: 's_zaoshanghao',
          options: [
            { label: '아침 등굣길 인사', img: 'assets/images/l1_check_morning.png' },
            { label: '저녁 하굣길 인사', img: 'assets/images/l1_check_evening.png' }
          ],
          answer: 0,
          explain: '早上好!(Zǎoshang hǎo!)는 아침 인사입니다.',
          wrongItem: { cn: '早上好!', py: 'Zǎoshang hǎo!', kr: '아침 인사', audioId: 's_zaoshanghao', prompt: '확인하기 1' }
        },
        {
          type: 'builder',
          kicker: '확인하기 2-❶ · 문장 완성 (교과서 37쪽)',
          title: '보기의 단어를 배열하여 “선생님 안녕하세요!”를 완성하세요.',
          audioId: 's_laoshihao',
          img: 'assets/images/mascot_pandas.png',
          promptSuffix: ' !',
          tokens: ['hǎo', 'dàjiā', 'jiàn', 'lǎoshī', 'míngtiān'],
          answer: ['lǎoshī', 'hǎo'],
          explain: '선생님 안녕하세요! → Lǎoshī hǎo!',
          wrongItem: { cn: '老师好!', py: 'Lǎoshī hǎo!', kr: '선생님 안녕하세요!', audioId: 's_laoshihao', prompt: '확인하기 2-1' }
        },
        {
          type: 'builder',
          kicker: '확인하기 2-❷ · 문장 완성 (교과서 37쪽)',
          title: '보기의 단어를 배열하여 “내일 만나자!”를 완성하세요.',
          audioId: 's_mingtianjian',
          promptSuffix: ' !',
          tokens: ['hǎo', 'dàjiā', 'jiàn', 'lǎoshī', 'míngtiān'],
          answer: ['míngtiān', 'jiàn'],
          explain: '내일 만나자! → Míngtiān jiàn!',
          wrongItem: { cn: '明天见!', py: 'Míngtiān jiàn!', kr: '내일 만나자!', audioId: 's_mingtianjian', prompt: '확인하기 2-2' }
        },
        {
          type: 'mcq',
          kicker: '확인하기 3-❶ · 상황 대화 (교과서 37쪽)',
          title: 'A가 “谢谢! (Xièxie!)”라고 말할 때 알맞은 대답은?',
          audioId: 's_xiexie',
          options: [
            { cn: '没关系。', py: 'Méi guānxi.', img: 'assets/images/l1_check_meiguanxi.png' },
            { cn: '不客气。', py: 'Bú kèqi.', img: 'assets/images/l1_check_bukeqi.png' }
          ],
          answer: 1,
          explain: '감사 표현(谢谢!)에는 不客气。(Bú kèqi.)로 답합니다.',
          wrongItem: { cn: '不客气。', py: 'Bú kèqi.', kr: '천만에요', audioId: 's_bukeqi', prompt: '확인하기 3-1' }
        },
        {
          type: 'mcq',
          kicker: '확인하기 3-❷ · 상황 대화 (교과서 37쪽)',
          title: 'A가 “对不起! (Duìbuqǐ!)”라고 사과할 때 알맞은 대답은?',
          audioId: 's_duibuqi',
          options: [
            { cn: '没关系。', py: 'Méi guānxi.', img: 'assets/images/l1_check_meiguanxi.png' },
            { cn: '不客气。', py: 'Bú kèqi.', img: 'assets/images/l1_check_bukeqi.png' }
          ],
          answer: 0,
          explain: '사과 표현(对不起!)에는 没关系。(Méi guānxi.)로 답합니다.',
          wrongItem: { cn: '没关系。', py: 'Méi guānxi.', kr: '괜찮아', audioId: 's_meiguanxi', prompt: '확인하기 3-2' }
        },
        {
          type: 'culture_read',
          kicker: '중국 문화 엿보기 · 교과서 38~39쪽',
          culture: L1.culture
        },
        {
          type: 'mcq',
          kicker: '문화 퀴즈 ➊ · 교과서 39쪽',
          title: L1.culture.quizzes[0].q,
          img: 'assets/images/l1_culture_uniform.png',
          options: [{ cn: '⭕ 맞다 (O)' }, { cn: '❌ 틀리다 (X)' }],
          answer: 1,
          explain: L1.culture.quizzes[0].explain,
          wrongItem: { cn: '开学啦!', py: 'Kāixué la!', kr: '중국은 9월 새 학년 시작', audioId: 's_kaixuela', prompt: '문화 퀴즈 1' }
        },
        {
          type: 'mcq',
          kicker: '문화 퀴즈 ➋ · 교과서 39쪽',
          title: L1.culture.quizzes[1].q,
          img: 'assets/images/l1_culture_eye.png',
          options: [{ cn: '⭕ 맞다 (O)' }, { cn: '❌ 틀리다 (X)' }],
          answer: 0,
          explain: L1.culture.quizzes[1].explain,
          wrongItem: { cn: '眼保健操', py: 'yǎn bǎojiàncāo', kr: '눈 건강 체조', audioId: 's_yanbaojiancao', prompt: '문화 퀴즈 2' }
        }
      ];
    }

    return [];
  }

  function buildUnitExtSteps(uid, nodeId) {
    const ext = window.UNITS_EXT?.[uid];
    if (!ext) return [];

    if (nodeId === 'vocab') {
      // Auto-create 6 listening & meaning MCQ questions from unit words
      const words = ext.words;
      const picked = words.slice(0, Math.min(6, words.length));
      return picked.map((w, idx) => {
        const distractors = words.filter((x) => x.id !== w.id).sort(() => 0.5 - Math.random()).slice(0, 3);
        const opts = [w, ...distractors].sort(() => 0.5 - Math.random());
        const ansIdx = opts.findIndex((o) => o.id === w.id);
        return {
          type: 'mcq',
          kicker: `제${uid}과 어휘 트레이닝 (${idx + 1}/${picked.length})`,
          title: idx % 2 === 0 ? `잘 듣고, 알맞은 뜻의 단어를 고르세요.` : `‘${w.kr}’에 해당하는 중국어 단어는?`,
          audioId: w.id,
          options: opts.map((o) => ({ cn: o.cn, py: o.py, kr: idx % 2 === 0 ? o.kr : '' })),
          answer: ansIdx,
          explain: `${w.cn} (${w.py}) = ${w.kr}`,
          wrongItem: { cn: w.cn, py: w.py, kr: w.kr, audioId: w.id, prompt: `제${uid}과 어휘` }
        };
      });
    }

    if (nodeId === 'dialogue') {
      const steps = [];
      ext.dialogues.forEach((d) => {
        steps.push({ type: 'dialogue_study', dialogue: d });
        steps.push({
          type: 'mcq',
          kicker: `제${uid}과 본문 이해 확인`,
          title: d.quiz.q,
          img: d.img,
          audioId: d.lines[d.lines.length - 1].audioId,
          options: d.quiz.options.map((txt) => ({ py: txt })),
          answer: d.quiz.answer,
          explain: d.quiz.explain,
          wrongItem: { cn: d.lines[0].cn, py: d.lines[0].py, kr: d.lines[0].kr, audioId: d.lines[0].audioId, prompt: d.title }
        });
      });
      return steps;
    }

    if (nodeId === 'grammar') {
      const steps = [];
      ext.grammarCards.forEach((gc) => {
        steps.push({ type: 'grammar_info', ...gc });
      });
      ext.grammarQuiz.forEach((gq) => {
        steps.push({ type: 'mcq', ...gq });
      });
      return steps;
    }

    if (nodeId === 'speaking') {
      return ext.speakingItems.slice(0, 5).map((it) => ({ type: 'speech_step', item: it }));
    }

    if (nodeId === 'game') {
      const steps = ext.builders.map((b) => ({ type: 'builder', ...b }));
      steps.push({
        type: 'escape_game',
        kicker: `제${uid}과 함께 해 보기 · 미니 게임`,
        title: ext.gameTitle,
        questions: ext.gameQuestions
      });
      return steps;
    }

    if (nodeId === 'assess') {
      const steps = [...ext.assessQuestions, ...ext.builders.slice(0, 1).map((b) => ({ type: 'builder', ...b }))];
      steps.push({ type: 'culture_read', kicker: `제${uid}과 중국 문화 엿보기`, culture: ext.culture });
      ext.culture.quizzes.forEach((cq, qi) => {
        steps.push({
          type: 'mcq',
          kicker: `제${uid}과 문화 퀴즈 ${qi + 1}`,
          title: cq.q,
          img: ext.culture.bannerImg,
          options: [{ cn: '⭕ 맞다 (O)' }, { cn: '❌ 틀리다 (X)' }],
          answer: cq.answer ? 0 : 1,
          explain: cq.explain
        });
      });
      return steps;
    }

    return [];
  }

  function startLesson(nodeId, confirmedExam = false) {
    const nodes = getUnitNodes(activeUnitId);
    const node = nodes.find((n) => n.id === nodeId);
    if (!node) return;
    AudioEngine.sfxClick();
    if (node.isWorkbookView) {
      currentView = 'workbook';
      document.body.classList.add('wide-view');
      document.querySelectorAll('.nav-item, .mnav-item').forEach((el) => el.classList.toggle('active', el.dataset.view === 'workbook'));
      WorkbookView.render(document.getElementById('mainContent'), activeUnitId);
      return;
    }

    const tCfg = AppStore.loadTeacherConfig();
    const isExamMode = nodeId === 'assess' && tCfg.examMode;
    const examInfo = state.examAttempted?.[activeUnitId];
    if (isExamMode && examInfo) {
      openModal(`
        <h3>🔒 제${activeUnitId}과 형성평가 응시 완료</h3>
        <p class="modal-desc">
          현재 <strong>형성평가 시험 모드</strong>가 켜져 있어 1회 응시 후 재도전이 잠겨 있습니다.<br/>
          제출 점수: <strong style="color:var(--duo-green-dark);font-size:1.1rem;">${examInfo.score ?? '-'}점</strong> (${examInfo.at || ''})
        </p>
        <p style="font-size:0.82rem;color:var(--text-muted);margin-bottom:14px;">재응시가 필요하면 선생님께 교사 대시보드에서 [🔄 시험 잠금 해제]를 요청해 주세요.</p>
        <button class="duo-btn duo-btn-blue full-width" onclick="App.closeModal()">확인</button>
      `);
      return;
    }
    if (isExamMode && !confirmedExam) {
      openModal(`
        <h3>🎯 제${activeUnitId}과 형성평가 시험 모드 안내</h3>
        <p class="modal-desc">
          지금 시작하는 <strong>[확인하기 평가]</strong>는 선생님 설정에 따라 <strong>1회 제한 평가 모드</strong>로 진행됩니다.<br/>
          • 풀이 중 정답 해설이 숨겨지며, 마지막에 한 번에 채점·제출됩니다.<br/>
          • 제출 후에는 재응시가 잠기며 점수가 교사 대시보드에 자동 기록됩니다.
        </p>
        <div style="display:flex;gap:10px;">
          <button class="duo-btn duo-btn-purple full-width" onclick="App.closeModal(); App.startLesson('assess', true);">🎯 평가 시작하기</button>
          <button class="duo-btn duo-btn-outline" onclick="App.closeModal()">취소</button>
        </div>
      `);
      return;
    }

    session = {
      unitId: activeUnitId,
      nodeId,
      node,
      isExamMode,
      steps: activeUnitId === 1 ? buildLessonSteps(nodeId) : buildUnitExtSteps(activeUnitId, nodeId),
      idx: 0,
      hearts: 5,
      gradedCount: 0,
      correctCount: 0,
      speechScores: [],
      selected: null,
      builtTokens: [],
      checked: false,
      isCorrect: false,
      escapeIdx: 0,
      escapeKeys: 0,
      escapeSelected: null,
      dialogueMasks: { py: true, kr: true, role: false },
      startedAt: Date.now()
    };

    document.getElementById('lessonOverlay').classList.remove('hidden');
    renderLessonStep();
  }

  function exitLesson() {
    AudioEngine.stop();
    AudioEngine.stopRecognition();
    document.getElementById('lessonOverlay').classList.add('hidden');
    session = null;
    updateChrome();
    navigate(currentView);
  }

  function renderLessonStep() {
    if (!session) return;
    const total = session.steps.length;
    const pct = Math.round((session.idx / total) * 100);
    document.getElementById('lessonProgressFill').style.width = `${pct}%`;
    document.getElementById('lessonHearts').textContent = `❤️ ${session.hearts}`;

    if (session.idx >= total) {
      renderLessonComplete();
      return;
    }

    const step = session.steps[session.idx];
    const body = document.getElementById('lessonBody');
    const footer = document.getElementById('lessonFooter');
    footer.className = 'lesson-footer';

    session.selected = null;
    session.builtTokens = [];
    session.checked = false;
    session.isCorrect = false;

    if (step.type === 'mcq') {
      body.innerHTML = `
        <span class="step-kicker">${step.kicker}</span>
        <h2 class="step-title">${step.title}</h2>
        <div style="display:flex;align-items:center;gap:16px;flex-wrap:wrap;margin-bottom:14px;">
          ${step.audioId ? `
            <div class="audio-btn-group">
              <button class="audio-pill" onclick="AudioEngine.play('${step.audioId}', {btnEl:this})">🔊 음성 듣기</button>
              <button class="audio-pill turtle" onclick="AudioEngine.play('${step.audioId}', {slow:true, btnEl:this})">🐢 천천히</button>
            </div>
          ` : ''}
        </div>
        ${step.img ? `<img src="${step.img}" alt="삽화" class="scene-illust" style="max-height:190px;" />` : ''}
        <div class="options-grid" id="mcqGrid">
          ${step.options.map((opt, i) => `
            <button class="option-tile" data-idx="${i}" onclick="App.selectMcq(${i})">
              ${opt.img ? `<img src="${opt.img}" alt="선택지" />` : ''}
              ${opt.cn ? `<div class="option-cn">${opt.cn}</div>` : ''}
              ${opt.py ? `<div class="option-py">${opt.py}</div>` : ''}
              ${opt.kr ? `<div class="option-kr">${opt.kr}</div>` : ''}
              ${opt.label ? `<div class="option-kr" style="font-weight:900;color:var(--text);">${opt.label}</div>` : ''}
            </button>
          `).join('')}
        </div>
      `;
      if (step.audioId) setTimeout(() => AudioEngine.play(step.audioId), 200);
      renderCheckFooter(false);
    }

    else if (step.type === 'builder') {
      body.innerHTML = `
        <span class="step-kicker">${step.kicker}</span>
        <h2 class="step-title">${step.title}</h2>
        ${step.audioId ? `
          <div class="audio-btn-group" style="margin-bottom:12px;">
            <button class="audio-pill" onclick="AudioEngine.play('${step.audioId}', {btnEl:this})">🔊 음성 듣기</button>
            <button class="audio-pill turtle" onclick="AudioEngine.play('${step.audioId}', {slow:true, btnEl:this})">🐢 천천히</button>
          </div>
        ` : ''}
        ${step.img ? `<img src="${step.img}" alt="삽화" class="scene-illust" style="max-height:150px;" />` : ''}
        <div class="answer-tray" id="answerTray">
          <span style="color:var(--text-light);font-weight:700;font-size:0.88rem;">아래 단어 블록을 순서대로 눌러 문장을 완성하세요</span>
          <span style="margin-left:auto;font-weight:900;color:var(--text-muted);">${step.promptSuffix || ''}</span>
        </div>
        <div class="word-bank" id="wordBank">
          ${step.tokens.map((tk, i) => `
            <button class="word-token" data-tidx="${i}" onclick="App.addToken(${i})">${tk}</button>
          `).join('')}
        </div>
      `;
      if (step.audioId) setTimeout(() => AudioEngine.play(step.audioId), 200);
      renderCheckFooter(false);
    }

    else if (step.type === 'dialogue_study') {
      const d = step.dialogue;
      const m = session.dialogueMasks;
      body.innerHTML = `
        <span class="step-kicker">교과서 본문 회화</span>
        <h2 class="step-title">${d.title}</h2>
        <p style="font-size:0.88rem;color:var(--text-muted);margin-bottom:12px;">${d.desc}</p>
        <div class="scene-card">
          <img src="${d.img}" alt="${d.title}" class="scene-illust" />
          <div class="toggle-bar">
            <button class="audio-pill" onclick="App.playActiveDialogue()">▶ 전체 대화 듣기</button>
            <button class="toggle-chip ${m.py ? 'active' : ''}" onclick="App.toggleDialogueOpt('py')">병음 ${m.py ? 'ON' : 'OFF'}</button>
            <button class="toggle-chip ${m.kr ? 'active' : ''}" onclick="App.toggleDialogueOpt('kr')">해석 ${m.kr ? 'ON' : 'OFF'}</button>
            <button class="toggle-chip ${m.role ? 'active' : ''}" onclick="App.toggleDialogueOpt('role')">🎭 역할극 모드 ${m.role ? 'ON' : 'OFF'}</button>
          </div>
          <div class="dialogue-list">
            ${d.lines.map((ln, idx) => {
              const hiddenRole = m.role && idx === 1;
              return `
                <div class="chat-row ${ln.side}">
                  <div class="speaker-badge">${ln.speaker}</div>
                  <div class="chat-bubble">
                    <div>
                      ${hiddenRole ? `
                        <div class="masked-line" onclick="this.innerHTML='<span class=cn style=font-size:1.3rem;color:#3c3c3c;>${ln.cn}</span> <span style=color:#1899d6;>${ln.py}</span> (${ln.kr})'">
                          🎭 내 차례! 먼저 말해보고 눌러서 정답 확인 (${ln.kr})
                        </div>
                      ` : `
                        <div class="chat-cn">${ln.cn}</div>
                        ${m.py ? `<div class="chat-py">${ln.py}</div>` : ''}
                        ${m.kr ? `<div class="chat-kr">${ln.kr}</div>` : ''}
                      `}
                    </div>
                    <div class="audio-btn-group">
                      <button class="audio-pill" onclick="AudioEngine.play('${ln.audioId}', {gender:'${ln.gender}', btnEl:this})">🔊</button>
                      <button class="audio-pill turtle" onclick="AudioEngine.play('${ln.audioId}', {gender:'${ln.gender}', slow:true, btnEl:this})">🐢</button>
                    </div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
        <div class="tip-card rail-card" style="display:flex;gap:12px;align-items:center;">
          <img src="assets/images/mascot_robot.png" alt="팁" style="width:46px;height:46px;object-fit:contain;" />
          <p class="tip-body"><strong>핵심 포인트:</strong> ${d.tip}</p>
        </div>
      `;
      renderContinueFooter('잘 이해했어요! 계속하기 →');
    }

    else if (step.type === 'grammar_info') {
      body.innerHTML = `
        <span class="step-kicker">${step.kicker}</span>
        <h2 class="step-title">${step.title}</h2>
        <div class="grammar-hero">
          <div>
            <p style="font-size:0.9rem;font-weight:700;color:#334155;">💡 ${step.tip}</p>
          </div>
          <div style="display:flex;gap:8px;">
            <img src="${step.img}" alt="어법 삽화 1" style="flex:1;" />
            ${step.img2 ? `<img src="${step.img2}" alt="어법 삽화 2" style="flex:1;" />` : ''}
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:10px;">
          ${step.examples.map((ex) => `
            <div class="chat-bubble">
              <div>
                <span style="font-size:0.72rem;font-weight:800;color:var(--duo-purple-dark);background:var(--duo-purple-light);padding:2px 8px;border-radius:999px;">${ex.label}</span>
                <div class="chat-cn" style="margin-top:4px;">${ex.cn}</div>
                <div class="chat-py">${ex.py}</div>
                <div class="chat-kr">${ex.kr}</div>
              </div>
              <div class="audio-btn-group">
                <button class="audio-pill" onclick="AudioEngine.play('${ex.audioId}', {btnEl:this})">🔊 듣기</button>
                <button class="audio-pill turtle" onclick="AudioEngine.play('${ex.audioId}', {slow:true, btnEl:this})">🐢</button>
              </div>
            </div>
          `).join('')}
        </div>
      `;
      renderContinueFooter('어법 확인 완료! 다음으로 →');
    }

    else if (step.type === 'grammar_pronouns') {
      body.innerHTML = `
        <span class="step-kicker">${step.kicker}</span>
        <h2 class="step-title">${step.title}</h2>
        <p style="font-size:0.88rem;color:var(--text-muted);">복수를 나타낼 때는 뒤에 <strong>们(men)</strong>을 붙입니다. 각 캐릭터 카드를 눌러 원어민 발음을 들어보세요!</p>
        <div class="pronoun-grid">
          ${step.pronouns.map((p) => `
            <button class="pronoun-card" onclick="AudioEngine.play('${p.audioId}', {btnEl:this})">
              <img src="${p.img}" alt="${p.kr}" />
              <div style="font-size:0.7rem;color:var(--text-muted);font-weight:800;">${p.person}</div>
              <div class="cn" style="font-size:1.35rem;font-weight:900;">${p.cn}</div>
              <div style="font-size:0.86rem;font-weight:800;color:var(--duo-blue-dark);">${p.py}</div>
              <div style="font-size:0.8rem;color:var(--text-muted);font-weight:700;">${p.kr}</div>
            </button>
          `).join('')}
        </div>
      `;
      renderContinueFooter('인칭대명사 학습 완료! →');
    }

    else if (step.type === 'speech_step') {
      const it = step.item;
      body.innerHTML = `
        <span class="step-kicker">말해 보기 · 발음 따라 말하기</span>
        <h2 class="step-title">원어민 발음을 듣고 마이크에 따라 말해 보세요!</h2>
        <div class="speech-box">
          <img src="${it.img}" alt="${it.kr}" class="speech-illust" />
          <div style="font-size:0.8rem;font-weight:800;color:var(--duo-teal);margin-bottom:4px;">${it.hint}</div>
          <div class="speech-target-cn">${it.cn}</div>
          <div class="speech-target-py">${it.py}</div>
          <div class="speech-target-kr">${it.kr}</div>
          <div class="audio-btn-group" style="justify-content:center;">
            <button class="audio-pill" onclick="AudioEngine.play('${it.audioId}', {btnEl:this, fallbackText:'${it.cn}'})">🔊 원어민 듣기</button>
            <button class="audio-pill turtle" onclick="AudioEngine.play('${it.audioId}', {slow:true, btnEl:this, fallbackText:'${it.cn}'})">🐢 천천히 듣기</button>
          </div>
          <button class="mic-btn" id="lessonMicBtn" onclick="App.runLessonMic()">🎙️</button>
          <div id="lessonSpeechStatus" style="font-size:0.9rem;font-weight:800;color:var(--text-muted);">
            마이크 버튼을 누르고 <strong>"${it.py}"</strong>라고 말해보세요!
          </div>
          <div id="lessonSpeechCard" class="speech-result-card hidden"></div>
        </div>
      `;
      setTimeout(() => AudioEngine.play(it.audioId), 250);
      footer.innerHTML = `
        <div class="lesson-footer-inner">
          <button class="duo-btn duo-btn-outline" onclick="App.selfCompleteSpeechStep()">마이크 없이 자가 발음 체크 (통과)</button>
          <button class="duo-btn duo-btn-green" id="speechNextBtn" disabled onclick="App.nextStep()">다음 문제 →</button>
        </div>
      `;
    }

    else if (step.type === 'escape_game') {
      renderEscapeGameStep();
    }

    else if (step.type === 'culture_read') {
      const c = step.culture;
      body.innerHTML = `
        <span class="step-kicker">${step.kicker}</span>
        <h2 class="step-title">${c.title}</h2>
        <img src="${c.bannerImg}" alt="${c.title}" class="scene-illust" style="max-height:220px;" />
        <div class="culture-grid">
          ${c.cards.map((card) => `
            <div class="culture-card">
              <img src="${card.img}" alt="${card.title}" />
              <div class="culture-card-body">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                  <h4>${card.title}</h4>
                  ${card.audioId ? `<button class="audio-pill" style="padding:4px 9px;font-size:0.75rem;" onclick="AudioEngine.play('${card.audioId}', {btnEl:this})">🔊</button>` : ''}
                </div>
                <p>${card.body}</p>
              </div>
            </div>
          `).join('')}
        </div>
      `;
      renderContinueFooter('중국 문화 퀴즈 풀러 가기 →');
    }
  }

  function renderCheckFooter(enabled) {
    const footer = document.getElementById('lessonFooter');
    footer.className = 'lesson-footer';
    footer.innerHTML = `
      <div class="lesson-footer-inner">
        <span style="font-size:0.84rem;color:var(--text-muted);font-weight:700;">답을 선택한 뒤 확인 버튼을 누르세요</span>
        <button class="duo-btn duo-btn-green" id="checkBtn" ${enabled ? '' : 'disabled'} onclick="App.checkCurrentStep()">정답 확인</button>
      </div>
    `;
  }

  function renderContinueFooter(label) {
    const footer = document.getElementById('lessonFooter');
    footer.className = 'lesson-footer';
    footer.innerHTML = `
      <div class="lesson-footer-inner">
        <span></span>
        <button class="duo-btn duo-btn-green" onclick="App.nextStep()">${label}</button>
      </div>
    `;
  }

  function selectMcq(idx) {
    if (!session || session.checked) return;
    AudioEngine.sfxClick();
    session.selected = idx;
    document.querySelectorAll('#mcqGrid .option-tile').forEach((el, i) => {
      el.classList.toggle('selected', i === idx);
    });
    const cb = document.getElementById('checkBtn');
    if (cb) cb.disabled = false;
  }

  function addToken(tidx) {
    if (!session || session.checked) return;
    const step = session.steps[session.idx];
    if (session.builtTokens.includes(tidx)) return;
    AudioEngine.sfxClick();
    session.builtTokens.push(tidx);
    updateBuilderUI(step);
  }

  function removeToken(pos) {
    if (!session || session.checked) return;
    const step = session.steps[session.idx];
    AudioEngine.sfxClick();
    session.builtTokens.splice(pos, 1);
    updateBuilderUI(step);
  }

  function updateBuilderUI(step) {
    const tray = document.getElementById('answerTray');
    tray.innerHTML = (session.builtTokens.length
      ? session.builtTokens.map((tidx, pos) => `<button class="word-token" style="border-color:var(--duo-blue);background:var(--duo-blue-light);" onclick="App.removeToken(${pos})">${step.tokens[tidx]}</button>`).join('')
      : `<span style="color:var(--text-light);font-weight:700;font-size:0.88rem;">아래 단어 블록을 순서대로 눌러 문장을 완성하세요</span>`) +
      `<span style="margin-left:auto;font-weight:900;color:var(--text-muted);">${step.promptSuffix || ''}</span>`;

    document.querySelectorAll('#wordBank .word-token').forEach((el, i) => {
      el.classList.toggle('used', session.builtTokens.includes(i));
    });
    const cb = document.getElementById('checkBtn');
    if (cb) cb.disabled = session.builtTokens.length === 0;
  }

  function playActiveDialogue() {
    if (!session) return;
    const step = session.steps[session.idx];
    if (step && step.dialogue && step.dialogue.lines) {
      AudioEngine.playSequence(step.dialogue.lines);
    }
  }

  function toggleDialogueOpt(key) {
    session.dialogueMasks[key] = !session.dialogueMasks[key];
    renderLessonStep();
  }

  function checkCurrentStep() {
    if (!session || session.checked) return;
    const step = session.steps[session.idx];
    session.checked = true;
    session.gradedCount++;

    let isCorrect = false;
    if (step.type === 'mcq') {
      isCorrect = session.selected === step.answer;
      document.querySelectorAll('#mcqGrid .option-tile').forEach((el, i) => {
        if (i === step.answer) el.classList.add('correct-mark');
        else if (i === session.selected && !isCorrect) el.classList.add('wrong-mark');
      });
    } else if (step.type === 'builder') {
      const picked = session.builtTokens.map((i) => step.tokens[i]);
      isCorrect = JSON.stringify(picked) === JSON.stringify(step.answer);
    }

    session.isCorrect = isCorrect;
    if (isCorrect) {
      session.correctCount++;
      if (!session.isExamMode) AudioEngine.sfxCorrect();
    } else {
      session.hearts = Math.max(1, session.hearts - 1);
      document.getElementById('lessonHearts').textContent = `❤️ ${session.hearts}`;
      if (!session.isExamMode) AudioEngine.sfxWrong();
      if (step.wrongItem) recordWrongNote(step.wrongItem);
    }

    const footer = document.getElementById('lessonFooter');
    if (session.isExamMode) {
      AudioEngine.sfxClick();
      footer.className = 'lesson-footer';
      footer.innerHTML = `
        <div class="lesson-footer-inner">
          <div class="feedback-msg">
            <div class="feedback-badge">🎯</div>
            <div>
              <div class="feedback-title" style="color:#4f46e5;">답안이 기록되었습니다 (시험 모드)</div>
              <div class="feedback-sub">최종 점수는 마지막 제출 화면에서 공개됩니다.</div>
            </div>
          </div>
          <button class="duo-btn duo-btn-purple" onclick="App.nextStep()">다음 문제 →</button>
        </div>
      `;
      return;
    }
    footer.className = `lesson-footer ${isCorrect ? 'correct' : 'wrong'}`;
    footer.innerHTML = `
      <div class="lesson-footer-inner">
        <div class="feedback-msg">
          <div class="feedback-badge">${isCorrect ? '🎉' : '💡'}</div>
          <div>
            <div class="feedback-title">${isCorrect ? '太棒了! 정답이에요!' : '아쉬워요! 다시 확인해 봐요'}</div>
            <div class="feedback-sub">${step.explain}</div>
          </div>
        </div>
        <button class="duo-btn ${isCorrect ? 'duo-btn-green' : 'duo-btn-red'}" onclick="App.nextStep()">계속하기 →</button>
      </div>
    `;
  }

  function recordWrongNote(item) {
    const exists = state.wrongNotes.some((w) => w.cn === item.cn && w.prompt === item.prompt);
    if (!exists) {
      state.wrongNotes.unshift({ ...item, date: new Date().toLocaleDateString('ko-KR') });
      if (state.wrongNotes.length > 20) state.wrongNotes.pop();
      AppStore.saveStudent(state);
    }
  }

  // Speech Step in Lesson Runner
  function runLessonMic() {
    const step = session.steps[session.idx];
    const it = step.item;
    const btn = document.getElementById('lessonMicBtn');
    const status = document.getElementById('lessonSpeechStatus');
    const card = document.getElementById('lessonSpeechCard');

    if (!AudioEngine.isSpeechRecognitionSupported()) {
      selfCompleteSpeechStep();
      return;
    }

    AudioEngine.startRecognition({
      targetCn: it.cn,
      acceptList: it.accept,
      onStart: () => {
        btn.classList.add('listening');
        status.textContent = '🔴 듣고 있어요... 또렷하게 말해 보세요!';
        status.style.color = 'var(--duo-red)';
      },
      onResult: ({ transcript, score }) => {
        const finalScore = Math.max(score, 60);
        session.speechScores.push(finalScore);
        state.speechHistory[it.id] = Math.max(state.speechHistory[it.id] || 0, finalScore);
        AppStore.saveStudent(state);

        if (finalScore >= 75) AudioEngine.sfxCorrect(); else AudioEngine.sfxWrong();
        const verdict = finalScore >= 90 ? '🎉 太棒了! 원어민 수준의 발음이에요!' : finalScore >= 75 ? '👏 很好! 아주 자연스러워요!' : '💡 한 번 더 들어보고 도전해도 좋아요!';
        card.classList.remove('hidden');
        card.innerHTML = `
          <div><strong>인식된 중국어:</strong> <span class="cn" style="font-size:1.25rem;color:var(--duo-blue-dark);">${transcript}</span></div>
          <div class="score-bar-wrap">
            <div class="progress-track" style="flex:1;"><div class="progress-fill" style="width:${finalScore}%;"></div></div>
            <strong>${finalScore}점</strong>
          </div>
          <div style="margin-top:6px;font-size:0.86rem;font-weight:800;color:${finalScore >= 75 ? 'var(--duo-green-dark)' : 'var(--duo-orange)'};">${verdict}</div>
        `;
        status.textContent = '다시 말해서 더 높은 점수에 도전하거나 다음으로 넘어가세요!';
        status.style.color = 'var(--text-muted)';
        const nextBtn = document.getElementById('speechNextBtn');
        if (nextBtn) nextBtn.disabled = false;
      },
      onError: () => {
        status.textContent = '마이크를 사용할 수 없거나 음성이 인식되지 않았습니다. 다시 시도하거나 아래 자가 체크 버튼을 눌러주세요.';
        status.style.color = 'var(--duo-orange)';
      },
      onEnd: () => {
        btn.classList.remove('listening');
      }
    });
  }

  function selfCompleteSpeechStep() {
    const step = session.steps[session.idx];
    const it = step.item;
    session.speechScores.push(88);
    state.speechHistory[it.id] = Math.max(state.speechHistory[it.id] || 0, 88);
    AudioEngine.sfxCorrect();
    AppStore.saveStudent(state);
    nextStep();
  }

  // Escape King Board Game (교과서 36쪽 10문제)
  function renderEscapeGameStep() {
    const step = session.steps[session.idx];
    const qs = step.questions;
    const body = document.getElementById('lessonBody');
    const footer = document.getElementById('lessonFooter');

    if (session.escapeIdx >= qs.length) {
      AudioEngine.sfxComplete();
      body.innerHTML = `
        <div class="celebrate-card">
          <img src="assets/images/detective_win.png" alt="탈출 성공" />
          <h2 style="font-size:1.6rem;font-weight:900;color:var(--duo-green-dark);">🔓 탈출 성공! 好! 好! 好! 탈출왕!</h2>
          <p style="color:var(--text-muted);font-weight:700;margin-top:6px;">열쇠 10개 중 <strong>${session.escapeKeys}개</strong>를 획득했습니다!</p>
        </div>
      `;
      renderContinueFooter('단계 완료하고 보상 받기 →');
      return;
    }

    const q = qs[session.escapeIdx];
    session.escapeSelected = null;

    body.innerHTML = `
      <span class="step-kicker">${step.kicker}</span>
      <div class="escape-header">
        <div style="display:flex;align-items:center;gap:10px;">
          <img src="assets/images/detective_start.png" alt="탐정" />
          <div>
            <strong style="font-size:1rem;">好! 好! 好! 탈출왕 (${session.escapeIdx + 1} / ${qs.length})</strong>
            <div style="font-size:0.78rem;color:#334155;">정답을 맞히면 ‘好’ 열쇠를 획득해요!</div>
          </div>
        </div>
        <div class="keys-strip">
          ${qs.map((_, i) => `<span class="key-badge ${i < session.escapeKeys ? 'got' : ''}">🔑 ${i + 1}</span>`).join('')}
        </div>
      </div>

      <h2 class="step-title">열쇠 ${q.num}. ${q.q}</h2>
      ${q.audioId ? `<button class="audio-pill" style="margin-bottom:10px;" onclick="AudioEngine.play('${q.audioId}', {btnEl:this})">🔊 발음 듣기</button>` : ''}

      <div class="options-grid" id="escapeGrid">
        ${q.options.map((opt, i) => `
          <button class="option-tile" onclick="App.answerEscape(${i})">
            ${opt.img ? `<img src="${opt.img}" alt="${opt.label}" />` : ''}
            <div class="option-cn" style="font-size:1.25rem;">${opt.label}</div>
          </button>
        `).join('')}
      </div>
    `;
    footer.className = 'lesson-footer';
    footer.innerHTML = `
      <div class="lesson-footer-inner">
        <span style="font-size:0.84rem;color:var(--text-muted);font-weight:700;">보기 카드를 누르면 바로 열쇠 획득 여부가 결정됩니다!</span>
        <span style="font-weight:900;color:var(--duo-teal);">현재 열쇠: 🔑 ${session.escapeKeys}개</span>
      </div>
    `;
  }

  function answerEscape(pickIdx) {
    const step = session.steps[session.idx];
    const q = step.questions[session.escapeIdx];
    const ok = pickIdx === q.answer;
    session.gradedCount++;
    if (ok) {
      session.correctCount++;
      session.escapeKeys++;
      AudioEngine.sfxCorrect();
    } else {
      AudioEngine.sfxWrong();
      recordWrongNote({ cn: q.options[q.answer].label, py: '', kr: q.q, prompt: '탈출왕 게임' });
    }
    const footer = document.getElementById('lessonFooter');
    footer.className = `lesson-footer ${ok ? 'correct' : 'wrong'}`;
    footer.innerHTML = `
      <div class="lesson-footer-inner">
        <div class="feedback-msg">
          <div class="feedback-badge">${ok ? '🔑' : '😅'}</div>
          <div>
            <div class="feedback-title">${ok ? '好! 열쇠 획득!' : `정답은 "${q.options[q.answer].label}"이에요!`}</div>
          </div>
        </div>
        <button class="duo-btn ${ok ? 'duo-btn-green' : 'duo-btn-red'}" onclick="App.nextEscapeQuestion()">다음 칸으로 →</button>
      </div>
    `;
    document.querySelectorAll('#escapeGrid .option-tile').forEach((el, i) => {
      el.disabled = true;
      if (i === q.answer) el.classList.add('correct-mark');
      else if (i === pickIdx && !ok) el.classList.add('wrong-mark');
    });
  }

  function nextEscapeQuestion() {
    session.escapeIdx++;
    renderEscapeGameStep();
  }

  function nextStep() {
    AudioEngine.stop();
    session.idx++;
    renderLessonStep();
  }

  function renderLessonComplete() {
    AudioEngine.sfxComplete();
    document.getElementById('lessonProgressFill').style.width = '100%';

    let score = 100;
    if (session.nodeId === 'speaking' && session.speechScores.length) {
      score = Math.round(session.speechScores.reduce((a, b) => a + b, 0) / session.speechScores.length);
    } else if (session.gradedCount > 0) {
      score = Math.round((session.correctCount / session.gradedCount) * 100);
    }

    const earnedXP = session.node.xp + (score >= 90 ? 10 : 0);
    const uid = session.unitId || activeUnitId;
    const uStages = getUnitStages(uid);
    const prevBest = uStages[session.nodeId]?.score || 0;
    uStages[session.nodeId] = { score: session.isExamMode ? score : Math.max(prevBest, score), updatedAt: Date.now() };
    if (uid === 1) state.stages[session.nodeId] = uStages[session.nodeId];
    if (session.isExamMode) {
      if (!state.examAttempted || typeof state.examAttempted !== 'object') state.examAttempted = {};
      state.examAttempted[uid] = { score, at: new Date().toLocaleString('ko-KR') };
    }
    state.xp += earnedXP;
    state.hearts = 5;
    AppStore.saveStudent(state);
    updateChrome();

    const elapsed = Math.max(5, Math.round((Date.now() - session.startedAt) / 1000));
    const body = document.getElementById('lessonBody');
    body.innerHTML = `
      <div class="celebrate-card">
        <img src="assets/images/cover_mascot.png" alt="학습 완료" />
        <h2 style="font-size:1.85rem;font-weight:900;color:var(--duo-green-dark);">🎉 太棒了! 단계 완료!</h2>
        <p style="color:var(--text-muted);font-weight:700;margin-top:4px;">${session.node.title} 학습을 마쳤습니다.</p>
        <div class="celebrate-stats">
          <div class="cel-box xp"><small>획득 XP</small><strong>+${earnedXP}</strong></div>
          <div class="cel-box acc"><small>정확도/점수</small><strong>${score}점</strong></div>
          <div class="cel-box spd"><small>소요 시간</small><strong>${elapsed}초</strong></div>
        </div>
        <p style="font-size:0.84rem;color:var(--duo-teal-dark);font-weight:800;">
          ✅ 점수가 학생 기록과 교사 대시보드에 자동 저장되었습니다!
        </p>
      </div>
    `;
    const footer = document.getElementById('lessonFooter');
    footer.className = 'lesson-footer correct';
    footer.innerHTML = `
      <div class="lesson-footer-inner">
        <button class="duo-btn duo-btn-outline" onclick="App.exitLesson(); App.openSubmitModal();">📤 선생님께 제출하기</button>
        <button class="duo-btn duo-btn-green" onclick="App.exitLesson()">학습 코스로 돌아가기 →</button>
      </div>
    `;
  }

  // ==================== MODALS (PROFILE & SCORE SUBMIT) ====================
  function openModal(html) {
    document.getElementById('modalDialog').innerHTML = html;
    document.getElementById('modalBackdrop').classList.remove('hidden');
  }

  function closeModal() {
    document.getElementById('modalBackdrop').classList.add('hidden');
  }

  function openProfileModal() {
    openModal(`
      <h3>👤 학생 정보 설정</h3>
      <p class="modal-desc">입력한 반·학번·이름으로 점수가 저장되고 교사 대시보드에 집계됩니다.</p>
      <div class="form-group">
        <label>학급 (예: 1학년 1반)</label>
        <input id="profClass" value="${state.className}" />
      </div>
      <div class="form-group">
        <label>학번 (예: 10101)</label>
        <input id="profId" value="${state.studentId}" />
      </div>
      <div class="form-group">
        <label>이름</label>
        <input id="profName" value="${state.name}" />
      </div>
      <div style="display:flex;gap:10px;">
        <button class="duo-btn duo-btn-green full-width" onclick="App.saveProfile()">저장하기</button>
        <button class="duo-btn duo-btn-outline" onclick="App.closeModal()">취소</button>
      </div>
    `);
  }

  function saveProfile() {
    state.className = (document.getElementById('profClass').value || '1학년 1반').trim();
    state.studentId = (document.getElementById('profId').value || '10101').trim();
    state.name = (document.getElementById('profName').value || '학생').trim();
    AppStore.saveStudent(state);
    updateChrome();
    closeModal();
    showToast(`👤 ${state.className} ${state.studentId} ${state.name}님으로 설정되었습니다!`);
  }

  function openSubmitModal() {
    const code = AppStore.encodeSubmission(state);
    const rec = AppStore.buildRecordFromStudent(state);
    AppStore.upsertClassRecord(rec);
    const avg = AppStore.calcAvgScore(rec.stages);
    const cfg = AppStore.loadTeacherConfig();

    openModal(`
      <h3>📤 선생님께 학습 점수 제출</h3>
      <p class="modal-desc">
        <strong>${state.className} ${state.studentId} ${state.name}</strong>님의 현재 점수(평균 <strong>${avg ?? '-'}점</strong> · ⚡${state.xp} XP)가
        이 기기의 교사 대시보드에 즉시 반영되었습니다!
      </p>

      <div style="background:var(--bg-soft);border-radius:14px;padding:12px 14px;margin-bottom:12px;">
        <strong style="font-size:0.84rem;">📋 원격 제출용 코드 (학생 → 교사)</strong>
        <p style="font-size:0.78rem;color:var(--text-muted);margin-top:2px;">
          학생이 개인 폰/노트북에서 학습한 경우, 아래 코드를 복사해 클래스룸·메신저로 보내면 선생님이 한꺼번에 성적표에 불러올 수 있습니다.
        </p>
        <div class="code-box" id="submitCodeBox">${code}</div>
        <button class="duo-btn duo-btn-blue full-width" onclick="App.copySubmitCode()">📋 제출 코드 복사하기</button>
      </div>

      ${cfg.webhookUrl ? `
        <button class="duo-btn duo-btn-green full-width" style="margin-bottom:8px;" onclick="App.sendToSheet()">☁️ 구글 스프레드시트로 바로 전송</button>
      ` : ''}

      <div style="display:flex;gap:8px;margin-top:8px;">
        <button class="duo-btn duo-btn-purple full-width" onclick="App.closeModal(); App.navigate('teacher');">👩‍🏫 교사 대시보드에서 확인</button>
        <button class="duo-btn duo-btn-outline" onclick="App.closeModal()">닫기</button>
      </div>
    `);
  }

  function copySubmitCode() {
    const text = document.getElementById('submitCodeBox')?.textContent || '';
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(() => showToast('📋 제출 코드가 복사되었습니다!'));
    } else {
      showToast('코드를 드래그해 복사해 주세요.');
    }
  }

  async function sendToSheet() {
    const res = await AppStore.pushToWebhook(state);
    if (res.ok) showToast('☁️ 구글 스프레드시트로 점수를 전송했습니다!');
    else showToast('전송 중 오류가 발생했습니다. URL을 확인해 주세요.');
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), 2800);
  }

  window.addEventListener('DOMContentLoaded', init);

  return {
    getState: () => state,
    updateChrome,
    navigate,
    startLesson,
    exitLesson,
    selectMcq,
    addToken,
    removeToken,
    toggleDialogueOpt,
    checkCurrentStep,
    nextStep,
    runLessonMic,
    selfCompleteSpeechStep,
    answerEscape,
    nextEscapeQuestion,
    toggleVocabMask,
    setVocabSearch,
    setVocabScope,
    runStudioMic,
    selfPassStudio,
    saveCorePhrase,
    clearWrongNotes,
    openModal,
    closeModal,
    openProfileModal,
    saveProfile,
    getWordsByScope,
    setActiveUnit,
    setSpeechUnit,
    playActiveDialogue,
    openSubmitModal,
    copySubmitCode,
    sendToSheet,
    showToast
  };
})();
