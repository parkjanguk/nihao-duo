/* ============================================================
   Match Madness (60초 단어 짝맞추기) + A4 Printable Vocab Quiz
   + Multi-Unit Search & Exam Scope Selector
   ============================================================ */

window.VocabTools = (() => {
  // ==================== 60s MATCH MADNESS ====================
  let matchState = null;

  function getScopedWords(scope) {
    if (window.App && App.getWordsByScope) return App.getWordsByScope(scope || 'all');
    return [...TEXTBOOK_DATA.lesson1.words];
  }

  function openMatchGame(scope = 'all') {
    const words = getScopedWords(scope);
    matchState = {
      scope,
      pool: words,
      timeLeft: 60,
      matches: 0,
      combo: 0,
      maxCombo: 0,
      mistakes: 0,
      leftSlots: [],
      rightSlots: [],
      selectedLeft: null,
      selectedRight: null,
      timerId: null
    };
    refillBoard();
    renderMatchModal();
    matchState.timerId = setInterval(() => {
      if (!matchState) return;
      matchState.timeLeft--;
      const el = document.getElementById('matchTimerVal');
      if (el) el.textContent = `${matchState.timeLeft}초`;
      const bar = document.getElementById('matchTimerFill');
      if (bar) bar.style.width = `${Math.round((matchState.timeLeft / 60) * 100)}%`;
      if (matchState.timeLeft <= 0) finishMatchGame();
    }, 1000);
  }

  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function refillBoard() {
    const picked = shuffle(matchState.pool).slice(0, 5);
    matchState.leftSlots = picked.map((w) => ({ ...w, matched: false }));
    matchState.rightSlots = shuffle(picked).map((w) => ({ ...w, matched: false }));
    matchState.selectedLeft = null;
    matchState.selectedRight = null;
  }

  function renderMatchModal() {
    if (!matchState) return;
    App.openModal(`
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <h3 style="margin:0;">⚡ 60초 단어 짝맞추기</h3>
        <button class="toggle-chip" onclick="VocabTools.closeMatchGame()">종료 ✕</button>
      </div>
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px;">
        <strong id="matchTimerVal" style="color:var(--duo-red);min-width:44px;">${matchState.timeLeft}초</strong>
        <div class="progress-track" style="flex:1;">
          <div class="progress-fill" id="matchTimerFill" style="width:${Math.round((matchState.timeLeft/60)*100)}%;background:linear-gradient(90deg,var(--duo-orange),var(--duo-gold));"></div>
        </div>
        <strong style="color:var(--duo-green-dark);">✓ ${matchState.matches}쌍</strong>
        <span style="font-size:0.8rem;font-weight:900;color:var(--duo-purple-dark);">🔥${matchState.combo}</span>
      </div>
      <p style="font-size:0.8rem;color:var(--text-muted);margin-bottom:12px;">왼쪽 중국어 단어와 오른쪽 한국어 뜻을 빠르게 짝지어 보세요!</p>
      <div class="match-grid">
        <div class="match-col">
          ${matchState.leftSlots.map((w, i) => `
            <button class="match-tile ${w.matched ? 'matched' : ''} ${matchState.selectedLeft === i ? 'selected' : ''}"
              ${w.matched ? 'disabled' : ''} onclick="VocabTools.pickLeft(${i})">
              <span class="cn" style="font-size:1.25rem;font-weight:900;">${w.cn}</span>
              <small style="color:var(--duo-blue-dark);font-weight:800;">${w.py}</small>
            </button>
          `).join('')}
        </div>
        <div class="match-col">
          ${matchState.rightSlots.map((w, i) => `
            <button class="match-tile ${w.matched ? 'matched' : ''} ${matchState.selectedRight === i ? 'selected' : ''}"
              ${w.matched ? 'disabled' : ''} onclick="VocabTools.pickRight(${i})">
              <span style="font-weight:800;font-size:0.9rem;">${w.kr}</span>
            </button>
          `).join('')}
        </div>
      </div>
    `);
  }

  function pickLeft(idx) {
    if (!matchState) return;
    const w = matchState.leftSlots[idx];
    AudioEngine.play(w.id, { fallbackText: w.cn });
    matchState.selectedLeft = idx;
    checkMatchPair();
  }

  function pickRight(idx) {
    if (!matchState) return;
    AudioEngine.sfxClick();
    matchState.selectedRight = idx;
    checkMatchPair();
  }

  function checkMatchPair() {
    if (matchState.selectedLeft === null || matchState.selectedRight === null) {
      renderMatchModal();
      return;
    }
    const L = matchState.leftSlots[matchState.selectedLeft];
    const R = matchState.rightSlots[matchState.selectedRight];
    if (L.id === R.id) {
      L.matched = true;
      R.matched = true;
      matchState.matches++;
      matchState.combo++;
      matchState.maxCombo = Math.max(matchState.maxCombo, matchState.combo);
      matchState.selectedLeft = null;
      matchState.selectedRight = null;
      AudioEngine.sfxCorrect();
      if (matchState.leftSlots.every((x) => x.matched)) {
        refillBoard();
      }
      renderMatchModal();
    } else {
      matchState.mistakes++;
      matchState.combo = 0;
      AudioEngine.sfxWrong();
      matchState.selectedLeft = null;
      matchState.selectedRight = null;
      renderMatchModal();
    }
  }

  function finishMatchGame() {
    if (!matchState) return;
    clearInterval(matchState.timerId);
    const res = { ...matchState };
    matchState = null;
    AudioEngine.sfxComplete();

    const earnedXP = Math.min(40, Math.max(10, res.matches * 2));
    const st = App.getState();
    st.xp += earnedXP;
    st.matchBest = Math.max(st.matchBest || 0, res.matches);
    AppStore.saveStudent(st);
    App.updateChrome();

    App.openModal(`
      <div class="celebrate-card" style="padding:8px;">
        <img src="assets/images/mascot_pandas.png" alt="완료" style="width:120px;height:100px;" />
        <h3 style="font-size:1.5rem;color:var(--duo-green-dark);">⚡ 60초 짝맞추기 종료!</h3>
        <div class="celebrate-stats">
          <div class="cel-box acc"><small>성공한 짝</small><strong>${res.matches}쌍</strong></div>
          <div class="cel-box spd"><small>최고 콤보</small><strong>🔥${res.maxCombo}</strong></div>
          <div class="cel-box xp"><small>획득 XP</small><strong>+${earnedXP}</strong></div>
        </div>
        <p style="font-size:0.84rem;color:var(--text-muted);margin-bottom:14px;">나의 역대 최고 기록: <strong>${st.matchBest}쌍</strong></p>
        <div style="display:flex;gap:10px;">
          <button class="duo-btn duo-btn-gold full-width" onclick="VocabTools.openMatchGame()">🔁 다시 도전</button>
          <button class="duo-btn duo-btn-green full-width" onclick="App.closeModal()">닫기</button>
        </div>
      </div>
    `);
  }

  function closeMatchGame() {
    if (matchState && matchState.timerId) clearInterval(matchState.timerId);
    matchState = null;
    App.closeModal();
  }

  // ==================== A4 PRINTABLE VOCAB QUIZ GENERATOR ====================
  let quizCfg = { mode: 'meaning', count: 15, scope: 'u1', showKey: true, items: [] };

  function openPrintVocabQuiz(scope) {
    if (scope) quizCfg.scope = scope;
    generateQuizItems();
    renderPrintQuizModal();
  }

  function generateQuizItems() {
    const all = shuffle(getScopedWords(quizCfg.scope));
    quizCfg.items = all.slice(0, Math.min(quizCfg.count, all.length));
  }

  function renderPrintQuizModal() {
    const st = App.getState();
    const modeLabel = {
      meaning: '중국어를 보고 한국어 뜻 쓰기',
      pinyin: '한자와 뜻을 보고 한어병음 쓰기',
      hanzi: '뜻과 병음을 보고 한자 쓰기',
      mixed: '혼합형 (뜻·병음·한자 골고루)'
    }[quizCfg.mode];

    App.openModal(`
      <div class="no-print">
        <h3>📝 A4 단어 쪽지시험지 자동 생성기</h3>
        <p class="modal-desc">옵션을 고르고 <strong>인쇄 / PDF 저장</strong>을 누르면 교실에서 바로 나눠 쓸 수 있는 A4 시험지가 출력됩니다.</p>
        <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin-bottom:10px;">
          <div class="form-group" style="margin:0;">
            <label>출제 범위</label>
            <select onchange="VocabTools.updateQuizCfg('scope', this.value)">
              ${TEXTBOOK_DATA.units.map((u) => `<option value="u${u.id}" ${quizCfg.scope===`u${u.id}`?'selected':''}>${u.title}</option>`).join('')}
              <option value="midterm" ${quizCfg.scope==='midterm'?'selected':''}>중간(1~4과)</option>
              <option value="final" ${quizCfg.scope==='final'?'selected':''}>기말(5~8과)</option>
              <option value="all" ${quizCfg.scope==='all'?'selected':''}>전 단원(1~8과)</option>
            </select>
          </div>
          <div class="form-group" style="margin:0;">
            <label>출제 유형</label>
            <select onchange="VocabTools.updateQuizCfg('mode', this.value)">
              <option value="meaning" ${quizCfg.mode==='meaning'?'selected':''}>뜻 쓰기</option>
              <option value="pinyin" ${quizCfg.mode==='pinyin'?'selected':''}>한어병음 쓰기</option>
              <option value="hanzi" ${quizCfg.mode==='hanzi'?'selected':''}>한자 쓰기</option>
              <option value="mixed" ${quizCfg.mode==='mixed'?'selected':''}>혼합형</option>
            </select>
          </div>
          <div class="form-group" style="margin:0;">
            <label>문항 수</label>
            <select onchange="VocabTools.updateQuizCfg('count', Number(this.value))">
              <option value="10" ${quizCfg.count===10?'selected':''}>10문항</option>
              <option value="15" ${quizCfg.count===15?'selected':''}>15문항</option>
              <option value="20" ${quizCfg.count===20?'selected':''}>20문항</option>
              <option value="30" ${quizCfg.count===30?'selected':''}>30문항</option>
            </select>
          </div>
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
          <label style="font-size:0.84rem;font-weight:800;display:flex;align-items:center;gap:6px;cursor:pointer;">
            <input type="checkbox" ${quizCfg.showKey?'checked':''} onchange="VocabTools.updateQuizCfg('showKey', this.checked)" />
            교사용 정답지 함께 출력
          </label>
          <div style="display:flex;gap:8px;">
            <button class="duo-btn duo-btn-outline" style="padding:7px 12px;font-size:0.8rem;" onclick="VocabTools.reshuffleQuiz()">🔀 문제 새로 섞기</button>
            <button class="duo-btn duo-btn-green" style="padding:7px 14px;font-size:0.82rem;" onclick="VocabTools.printQuizSheet()">🖨️ A4 인쇄 / PDF</button>
          </div>
        </div>
      </div>

      <div class="quiz-preview-sheet" id="quizSheetPreview">
        <div class="a4-top-bar" style="padding-bottom:8px;margin-bottom:10px;">
          <div>
            <span class="a4-unit-pill">제1과 단어 평가</span>
            <strong style="margin-left:8px;font-size:1rem;">${modeLabel}</strong>
          </div>
          <div style="font-size:0.78rem;font-weight:700;">학급: ${st.className} &nbsp; 학번: _______ &nbsp; 이름: _______ &nbsp; 점수: ____ / ${quizCfg.items.length}</div>
        </div>
        <table class="quiz-print-table">
          <thead><tr><th style="width:36px;">번호</th><th>문제</th><th style="width:42%;">정답 쓰기</th></tr></thead>
          <tbody>
            ${quizCfg.items.map((w, i) => {
              const m = quizCfg.mode === 'mixed' ? ['meaning', 'pinyin', 'hanzi'][i % 3] : quizCfg.mode;
              let prompt = '';
              if (m === 'meaning') prompt = `<span class="cn" style="font-size:1.15rem;font-weight:900;">${w.cn}</span> <span style="color:#1899d6;margin-left:6px;">${w.py}</span>`;
              else if (m === 'pinyin') prompt = `<span class="cn" style="font-size:1.15rem;font-weight:900;">${w.cn}</span> <span style="color:#64748b;margin-left:6px;">(${w.kr})</span>`;
              else prompt = `<strong>${w.kr}</strong> <span style="color:#1899d6;margin-left:6px;">[${w.py}]</span>`;
              return `<tr><td>${i + 1}</td><td style="text-align:left;">${prompt}</td><td style="border-bottom:1px dashed #94a3b8;"></td></tr>`;
            }).join('')}
          </tbody>
        </table>
        ${quizCfg.showKey ? `
          <div style="margin-top:14px;padding-top:10px;border-top:2px dashed #cbd5e1;">
            <strong style="font-size:0.82rem;color:#1f7a6f;">✅ 교사용 정답지</strong>
            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:4px;font-size:0.75rem;margin-top:6px;">
              ${quizCfg.items.map((w, i) => `<div><strong>${i+1}.</strong> <span class="cn">${w.cn}</span> ${w.py} (${w.kr})</div>`).join('')}
            </div>
          </div>
        ` : ''}
      </div>

      <div class="no-print" style="margin-top:12px;">
        <button class="duo-btn duo-btn-outline full-width" onclick="App.closeModal()">닫기</button>
      </div>
    `);
  }

  function updateQuizCfg(k, v) {
    quizCfg[k] = v;
    if (k === 'count' || k === 'scope') generateQuizItems();
    renderPrintQuizModal();
  }

  function reshuffleQuiz() {
    generateQuizItems();
    renderPrintQuizModal();
  }

  function printQuizSheet() {
    const content = document.getElementById('quizSheetPreview')?.innerHTML;
    if (!content) return;
    const w = window.open('', '_blank', 'width=860,height=1000');
    if (!w) { window.print(); return; }
    w.document.write(`<!DOCTYPE html><html lang="ko"><head><meta charset="UTF-8"><title>제1과 단어 쪽지시험지</title>
      <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;700;900&family=Noto+Sans+SC:wght@700;900&display=swap" rel="stylesheet">
      <style>
        body{font-family:'Noto Sans KR',sans-serif;padding:18px 24px;color:#1e293b;}
        .cn{font-family:'Noto Sans SC',sans-serif;}
        .a4-top-bar{display:flex;justify-content:space-between;align-items:center;border-bottom:3px solid #2b9d8f;padding-bottom:8px;margin-bottom:12px;}
        .a4-unit-pill{background:#2b9d8f;color:#fff;padding:3px 10px;border-radius:999px;font-weight:900;font-size:0.84rem;}
        table{width:100%;border-collapse:collapse;font-size:0.9rem;}
        th,td{border:1px solid #cbd5e1;padding:7px 10px;text-align:center;}
        th{background:#f1f5f9;}
      </style></head><body>${content}<script>window.onload=function(){window.print();}<\/script></body></html>`);
    w.document.close();
  }

  return {
    openMatchGame,
    pickLeft,
    pickRight,
    closeMatchGame,
    openPrintVocabQuiz,
    updateQuizCfg,
    reshuffleQuiz,
    printQuizSheet
  };
})();
