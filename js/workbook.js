/* ============================================================
   Interactive Writing Practice Workbook (15 Words per Lesson)
   - Tab 1: Interactive Hanzi Stroke Animation & Real-Time Stroke
            Order Correction (Hanzi Writer) + Freehand Canvas
   - Tab 2: Printable A4 Worksheet (15 Words across 2 clean pages)
   ============================================================ */

window.WorkbookView = (() => {
  let activeUnitId = 1;
  let activeSubTab = 'hanzi'; // 'hanzi' | 'print'
  let activeWordIdx = 0;
  let activeCharIdx = 0;
  let practiceMode = 'guided'; // 'guided' (HanziWriter) | 'freehand'
  let showGuide = true;
  let penColor = '#1e293b';
  let penWidth = 7;

  let strokes = [];
  let currentStroke = null;
  let isDrawing = false;
  let writerInstance = null;

  function getUnitWbData(uid) {
    if (uid === 1) return TEXTBOOK_DATA.lesson1.workbook;
    return window.UNITS_EXT?.[uid]?.workbook || TEXTBOOK_DATA.lesson1.workbook;
  }

  function getUnitMeta(uid) {
    return TEXTBOOK_DATA.units.find((u) => u.id === uid) || TEXTBOOK_DATA.units[0];
  }

  function setUnit(uid) {
    activeUnitId = uid;
    activeWordIdx = 0;
    activeCharIdx = 0;
    const mc = document.getElementById('mainContent');
    if (mc) render(mc);
  }

  function getWorkbookState() {
    const st = App.getState();
    if (!st.workbook) st.workbook = { hanziCounts: {} };
    if (!st.workbook.hanziCounts) st.workbook.hanziCounts = {};
    return st.workbook;
  }

  function calcWorkbookScore(uid = activeUnitId) {
    const wb = getWorkbookState();
    const data = getUnitWbData(uid);
    const hanziTotal = data.chars.length;
    const hanziDone = data.chars.filter((w) => (wb.hanziCounts[w.id] || 0) >= 1).length;
    return Math.round((hanziDone / hanziTotal) * 100);
  }

  function syncWorkbookProgress(bonusXp = 0) {
    const st = App.getState();
    const score = calcWorkbookScore(activeUnitId);
    if (score > 0) {
      if (!st.unitStages) st.unitStages = {};
      if (!st.unitStages[activeUnitId]) st.unitStages[activeUnitId] = {};
      const prev = st.unitStages[activeUnitId].workbook?.score || 0;
      st.unitStages[activeUnitId].workbook = { score: Math.max(prev, score), updatedAt: Date.now() };
      if (activeUnitId === 1) st.stages.workbook = st.unitStages[1].workbook;
    }
    if (bonusXp > 0) st.xp += bonusXp;
    AppStore.saveStudent(st);
    App.updateChrome();
  }

  function render(container, overrideUnitId) {
    if (overrideUnitId) {
      activeUnitId = overrideUnitId;
      activeWordIdx = 0;
      activeCharIdx = 0;
    }
    const meta = getUnitMeta(activeUnitId);
    const data = getUnitWbData(activeUnitId);
    const wb = getWorkbookState();
    const score = calcWorkbookScore(activeUnitId);
    const st = App.getState();
    const appendixPage = 135 + activeUnitId;

    container.innerHTML = `
      <div class="wb-header no-print">
        <div>
          <span class="wb-kicker">교과서 부록 ${appendixPage}쪽 + 필수 어휘 확장 · 총 ${data.chars.length}단어 (전 8과 완성)</span>
          <h1>✍️ ${meta.title} <span class="cn">${meta.cn}</span> 쓰기 연습 워크북</h1>
          <p>실시간 <strong>획순 애니메이션 &amp; 획순 교정</strong>으로 15개 핵심 단어를 익히고, A4 인쇄용 워크북으로도 출력해 연습하세요.</p>
        </div>
        <div class="wb-progress-pill">
          <small>${meta.title} 워크북 달성률</small>
          <strong>${score}%</strong>
        </div>
      </div>

      <div class="wb-unit-strip no-print">
        ${TEXTBOOK_DATA.units.map((u) => {
          const uScore = calcWorkbookScore(u.id);
          return `
            <button class="wb-unit-chip ${u.id === activeUnitId ? 'active' : ''}"
              onclick="WorkbookView.setUnit(${u.id})">
              ${u.title} ${uScore > 0 ? `(${uScore}%)` : ''}
            </button>
          `;
        }).join('')}
      </div>

      <div class="wb-tabs no-print">
        <button class="wb-tab ${activeSubTab === 'hanzi' ? 'active' : ''}" onclick="WorkbookView.setTab('hanzi')">
          ✏️ 1. 한자 획순 따라 쓰기 (${data.chars.length}단어)
        </button>
        <button class="wb-tab ${activeSubTab === 'print' ? 'active' : ''}" onclick="WorkbookView.setTab('print')">
          🖨️ 2. A4 인쇄용 워크북 (${data.chars.length}단어 · PDF 저장)
        </button>
      </div>

      <div id="wbBody"></div>
    `;

    const body = document.getElementById('wbBody');
    if (activeSubTab === 'print') renderPrintTab(body, data, st, meta, appendixPage);
    else renderHanziTab(body, data, wb, meta, appendixPage);
  }

  function renderHanziTab(body, data, wb, meta, appendixPage) {
    const word = data.chars[activeWordIdx];
    const chars = Array.from(word.cn);
    if (activeCharIdx >= chars.length) activeCharIdx = 0;
    const activeChar = chars[activeCharIdx];
    const count = wb.hanziCounts[word.id] || 0;
    const hasHW = typeof window.HanziWriter !== 'undefined';
    if (!hasHW) practiceMode = 'freehand';

    body.innerHTML = `
      <div class="wb-hanzi-layout">
        <div class="wb-word-list wb-word-list-scroll">
          <div style="font-size:0.78rem;font-weight:900;color:var(--text-muted);margin-bottom:6px;padding:0 4px;">
            ${meta.title} 쓰기 필수 단어 (${data.chars.length}개)
          </div>
          ${data.chars.map((w, idx) => {
            const c = wb.hanziCounts[w.id] || 0;
            const done = c >= 3;
            return `
              <button class="wb-word-item ${idx === activeWordIdx ? 'active' : ''} ${done ? 'mastered' : ''}"
                onclick="WorkbookView.selectWord(${idx})">
                <div>
                  <span style="font-size:0.68rem;font-weight:900;color:${w.appendix ? 'var(--duo-teal)' : 'var(--duo-purple-dark)'};">${idx + 1}.</span>
                  <span class="cn wb-w-cn">${w.cn}</span>
                  <span class="wb-w-py">${w.py}</span>
                  <div class="wb-w-kr">${w.kr}</div>
                </div>
                <span class="wb-count-badge ${done ? 'done' : c > 0 ? 'mid' : ''}">${done ? '★ 완료' : `${c}/3회`}</span>
              </button>
            `;
          }).join('')}
        </div>

        <div class="wb-canvas-panel">
          <div class="wb-canvas-top">
            <div>
              <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
                <span style="font-size:0.74rem;font-weight:900;padding:3px 9px;border-radius:999px;background:${word.appendix ? '#ecfdf5' : '#f3e5ff'};color:${word.appendix ? '#1f7a6f' : '#7c3aed'};">
                  ${word.appendix ? `부록 ${appendixPage}쪽` : `${meta.title} 핵심 확장`} · ${word.strokes || ''}
                </span>
                <span class="cn" style="font-size:2rem;font-weight:900;">${word.cn}</span>
                <span style="font-family:var(--font-display);font-size:1.15rem;font-weight:900;color:var(--duo-blue-dark);">${word.py}</span>
                <span style="font-size:0.94rem;font-weight:700;color:var(--text-muted);">${word.kr}</span>
              </div>
              <div style="font-size:0.8rem;color:var(--duo-teal-dark);font-weight:800;margin-top:4px;">
                💡 필순 팁: ${word.tip}
              </div>
            </div>
            <div class="audio-btn-group">
              <button class="audio-pill" onclick="AudioEngine.play('${word.audioId}', {btnEl:this, fallbackText:'${word.cn}'})">🔊 발음 듣기</button>
              <button class="audio-pill turtle" onclick="AudioEngine.play('${word.audioId}', {slow:true, btnEl:this, fallbackText:'${word.cn}'})">🐢</button>
            </div>
          </div>

          ${word.strokeImg ? `
            <div class="wb-stroke-strip">
              <span class="wb-stroke-label">교과서 공식 필순 (부록 ${appendixPage}쪽)</span>
              <img src="${word.strokeImg}" alt="${word.cn} 필순" />
            </div>
          ` : ''}

          <!-- Mode Switcher (HanziWriter Stroke Correction vs Freehand) -->
          <div class="toggle-bar" style="margin-bottom:12px;">
            ${hasHW ? `
              <button class="toggle-chip ${practiceMode === 'guided' ? 'active' : ''}" onclick="WorkbookView.setPracticeMode('guided')">
                🖌️ 획순 애니메이션 &amp; 실시간 교정
              </button>
            ` : ''}
            <button class="toggle-chip ${practiceMode === 'freehand' ? 'active' : ''}" onclick="WorkbookView.setPracticeMode('freehand')">
              ✏️ 자유 필기 캔버스
            </button>
          </div>

          ${chars.length > 1 ? `
            <div class="wb-char-switcher">
              <span style="font-size:0.82rem;font-weight:800;color:var(--text-muted);">연습할 글자 선택:</span>
              ${chars.map((ch, ci) => `
                <button class="toggle-chip ${ci === activeCharIdx ? 'active' : ''}" onclick="WorkbookView.selectChar(${ci})">
                  <span class="cn" style="font-size:1.05rem;">${ch}</span> (${ci + 1}번째 글자)
                </button>
              `).join('')}
            </div>
          ` : ''}

          <div class="wb-stage">
            ${practiceMode === 'guided' && hasHW ? `
              <div class="tianzige-wrap hw-wrap">
                <svg class="hw-grid-bg" viewBox="0 0 320 320" width="320" height="320">
                  <line x1="160" y1="0" x2="160" y2="320" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="7 6"/>
                  <line x1="0" y1="160" x2="320" y2="160" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="7 6"/>
                  <line x1="0" y1="0" x2="320" y2="320" stroke="#e2e8f0" stroke-width="1" stroke-dasharray="6 6"/>
                  <line x1="320" y1="0" x2="0" y2="320" stroke="#e2e8f0" stroke-width="1" stroke-dasharray="6 6"/>
                </svg>
                <div id="hanziWriterTarget"></div>
              </div>
              <div class="wb-tools">
                <div class="wb-practice-box" style="background:#f0fdf4;border-color:#86efac;">
                  <div id="hwStatusMsg" style="font-size:0.86rem;font-weight:900;color:var(--duo-teal-dark);margin-bottom:10px;">
                    🖌️ 칸 안에서 획순에 맞게 한 획씩 따라 그려 보세요! 틀리면 올바른 획을 안내해 드려요.
                  </div>
                  <div style="display:flex;gap:8px;flex-wrap:wrap;">
                    <button class="duo-btn duo-btn-blue" style="padding:9px 14px;font-size:0.84rem;" onclick="WorkbookView.animateHanzi()">▶ 획순 애니메이션 보기</button>
                    <button class="duo-btn duo-btn-outline" style="padding:9px 14px;font-size:0.84rem;" onclick="WorkbookView.restartQuiz()">🔁 처음부터 다시 쓰기</button>
                  </div>
                </div>

                <div class="wb-practice-box">
                  <div style="font-size:0.82rem;font-weight:800;color:var(--text-muted);margin-bottom:8px;">
                    연습 횟수: <strong style="color:var(--duo-green-dark);">${count} / 3회</strong> (획순 쓰기를 끝내면 자동 기록됩니다!)
                  </div>
                  ${activeWordIdx < data.chars.length - 1 ? `
                    <button class="duo-btn duo-btn-green full-width" onclick="WorkbookView.selectWord(${activeWordIdx + 1})">
                      다음 단어 (${data.chars[activeWordIdx + 1].cn}) 연습 →
                    </button>
                  ` : `<div style="font-size:0.84rem;font-weight:900;color:var(--duo-green-dark);">🎉 제1과 마지막 15번 단어입니다!</div>`}
                </div>
              </div>
            ` : `
              <div class="tianzige-wrap">
                <canvas id="hanziCanvas" width="320" height="320"></canvas>
              </div>
              <div class="wb-tools">
                <div class="wb-tool-group">
                  <span class="wb-tool-label">펜 색상</span>
                  <div style="display:flex;gap:8px;">
                    ${['#1e293b', '#1899d6', '#ea2b2b', '#46a302'].map((col) => `
                      <button class="pen-swatch ${penColor === col ? 'active' : ''}" style="background:${col};" onclick="WorkbookView.setPenColor('${col}')"></button>
                    `).join('')}
                  </div>
                </div>
                <div class="wb-tool-group">
                  <label style="display:flex;align-items:center;gap:8px;cursor:pointer;font-size:0.86rem;font-weight:800;">
                    <input type="checkbox" ${showGuide ? 'checked' : ''} onchange="WorkbookView.toggleGuide(this.checked)" />
                    흐린 본보기 글자 보이기
                  </label>
                </div>
                <div style="display:flex;gap:8px;flex-wrap:wrap;">
                  <button class="duo-btn duo-btn-outline" style="padding:9px 14px;font-size:0.84rem;" onclick="WorkbookView.undoStroke()">↩️ 한 획 취소</button>
                  <button class="duo-btn duo-btn-outline" style="padding:9px 14px;font-size:0.84rem;" onclick="WorkbookView.clearCanvas()">🧹 지우기</button>
                </div>
                <div class="wb-practice-box">
                  <div style="font-size:0.82rem;font-weight:800;color:var(--text-muted);margin-bottom:6px;">
                    연습 횟수: <strong style="color:var(--duo-green-dark);">${count} / 3회</strong>
                  </div>
                  <button class="duo-btn duo-btn-green full-width" onclick="WorkbookView.completeOneWrite()">
                    ✅ 방금 쓴 글자 완료 기록 (+5 XP)
                  </button>
                  ${activeWordIdx < data.chars.length - 1 ? `
                    <button class="duo-btn duo-btn-blue full-width" style="margin-top:8px;" onclick="WorkbookView.selectWord(${activeWordIdx + 1})">
                      다음 단어 (${data.chars[activeWordIdx + 1].cn}) 연습 →
                    </button>
                  ` : ''}
                </div>
              </div>
            `}
          </div>
        </div>
      </div>
    `;

    strokes = [];
    if (practiceMode === 'guided' && hasHW) {
      initHanziWriter(activeChar, word);
    } else {
      setupCanvas(activeChar);
    }
  }

  function initHanziWriter(charText, word) {
    const target = document.getElementById('hanziWriterTarget');
    if (!target || typeof window.HanziWriter === 'undefined') return;
    target.innerHTML = '';
    writerInstance = window.HanziWriter.create(target, charText, {
      width: 320,
      height: 320,
      padding: 18,
      showOutline: true,
      showCharacter: false,
      strokeColor: '#1e293b',
      outlineColor: '#cbd5e1',
      highlightColor: '#58cc02',
      drawingColor: '#1899d6',
      drawingWidth: 16,
      showHintAfterMisses: 2,
      highlightOnComplete: true,
      onLoadCharDataError: () => {
        practiceMode = 'freehand';
        const mc = document.getElementById('mainContent');
        if (mc) render(mc);
      }
    });
    startWriterQuiz(word);
  }

  function startWriterQuiz(word) {
    if (!writerInstance) return;
    writerInstance.quiz({
      onMistake: (strokeData) => {
        AudioEngine.sfxWrong();
        const msg = document.getElementById('hwStatusMsg');
        if (msg) {
          msg.textContent = `💡 ${strokeData.strokeNum + 1}번째 획의 방향·순서를 다시 확인해 보세요! (안내선이 깜빡입니다)`;
          msg.style.color = 'var(--duo-orange)';
        }
      },
      onCorrectStroke: (strokeData) => {
        AudioEngine.sfxClick();
        const msg = document.getElementById('hwStatusMsg');
        if (msg) {
          msg.textContent = `👍 좋아요! ${strokeData.strokeNum + 1}번째 획 정확! (남은 획: ${strokeData.strokesRemaining}획)`;
          msg.style.color = 'var(--duo-green-dark)';
        }
      },
      onComplete: (summary) => {
        const wb = getWorkbookState();
        wb.hanziCounts[word.id] = (wb.hanziCounts[word.id] || 0) + 1;
        const count = wb.hanziCounts[word.id];
        syncWorkbookProgress(5);
        AudioEngine.sfxComplete();

        const chars = Array.from(word.cn);
        const msg = document.getElementById('hwStatusMsg');
        if (msg) {
          msg.textContent = `🎉 太棒了! '${chars[activeCharIdx]}' 획순 완성! (실수 ${summary.totalMistakes}회 · 연습 ${count}/3회 기록 +5 XP)`;
          msg.style.color = 'var(--duo-green-dark)';
        }
        App.showToast(`🌟 '${word.cn}' 획순 교정 완료! (${count}/3회 · +5 XP)`);

        setTimeout(() => {
          if (activeCharIdx < chars.length - 1) {
            activeCharIdx++;
          }
          const mc = document.getElementById('mainContent');
          if (mc && document.getElementById('hanziWriterTarget')) render(mc);
        }, 1200);
      }
    });
  }

  function animateHanzi() {
    if (!writerInstance) return;
    const msg = document.getElementById('hwStatusMsg');
    if (msg) { msg.textContent = '▶ 획순 시범 애니메이션 재생 중...'; msg.style.color = 'var(--duo-blue-dark)'; }
    writerInstance.animateCharacter({
      onComplete: () => {
        const word = getUnitWbData(activeUnitId).chars[activeWordIdx];
        if (msg) { msg.textContent = '✍️ 이제 시범대로 직접 따라 써 보세요!'; msg.style.color = 'var(--duo-teal-dark)'; }
        startWriterQuiz(word);
      }
    });
  }

  function restartQuiz() {
    const word = getUnitWbData(activeUnitId).chars[activeWordIdx];
    const chars = Array.from(word.cn);
    initHanziWriter(chars[activeCharIdx], word);
  }

  function setupCanvas(charText) {
    const canvas = document.getElementById('hanziCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const size = 320;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    canvas.style.width = size + 'px';
    canvas.style.height = size + 'px';
    ctx.scale(dpr, dpr);

    function redraw() {
      ctx.clearRect(0, 0, size, size);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, size, size);

      ctx.save();
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([7, 6]);
      ctx.beginPath();
      ctx.moveTo(size / 2, 0); ctx.lineTo(size / 2, size);
      ctx.moveTo(0, size / 2); ctx.lineTo(size, size / 2);
      ctx.stroke();

      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, 0); ctx.lineTo(size, size);
      ctx.moveTo(size, 0); ctx.lineTo(0, size);
      ctx.stroke();
      ctx.restore();

      if (showGuide) {
        ctx.save();
        ctx.fillStyle = 'rgba(148, 163, 184, 0.28)';
        ctx.font = '700 226px "Noto Sans SC", "KaiTi", "STKaiti", "Microsoft YaHei", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(charText, size / 2, size / 2 + 12);
        ctx.restore();
      }

      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      for (const st of strokes) {
        if (!st.points.length) continue;
        ctx.strokeStyle = st.color;
        ctx.lineWidth = st.width;
        ctx.beginPath();
        ctx.moveTo(st.points[0].x, st.points[0].y);
        for (let i = 1; i < st.points.length; i++) ctx.lineTo(st.points[i].x, st.points[i].y);
        ctx.stroke();
      }
    }

    canvas._redraw = redraw;
    redraw();

    function getPos(e) {
      const rect = canvas.getBoundingClientRect();
      return {
        x: ((e.clientX - rect.left) / rect.width) * size,
        y: ((e.clientY - rect.top) / rect.height) * size
      };
    }

    canvas.onpointerdown = (e) => {
      e.preventDefault();
      canvas.setPointerCapture(e.pointerId);
      isDrawing = true;
      currentStroke = { color: penColor, width: penWidth, points: [getPos(e)] };
      strokes.push(currentStroke);
      redraw();
    };
    canvas.onpointermove = (e) => {
      if (!isDrawing || !currentStroke) return;
      e.preventDefault();
      currentStroke.points.push(getPos(e));
      redraw();
    };
    const endDraw = () => { isDrawing = false; currentStroke = null; };
    canvas.onpointerup = endDraw;
    canvas.onpointercancel = endDraw;
  }

  function renderPrintWordRow(w, idx) {
    const cArr = Array.from(w.cn);
    const firstChar = cArr[0];
    const secondChar = cArr[1] || cArr[0];
    return `
      <div class="a4-word-row">
        <div class="a4-model-box cn">${cArr.length <= 2 ? firstChar : `<span style="font-size:1.35rem;">${w.cn}</span>`}</div>
        <div class="a4-trace-box cn">${cArr.length === 2 ? secondChar : cArr.length === 1 ? firstChar : `<span style="font-size:1.25rem;">${w.cn}</span>`}</div>
        <div class="a4-practice-col">
          <div class="a4-stroke-bar">
            ${w.strokeImg
              ? `<img src="${w.strokeImg}" alt="${w.cn} 필순" />`
              : `<span style="font-size:0.78rem;font-weight:800;color:#1f7a6f;">${idx + 1}. <strong>${w.py}</strong> ${w.kr} &nbsp;|&nbsp; 총 ${w.strokes} · ${w.tip}</span>`}
          </div>
          <div class="a4-grid-cells">
            ${Array.from({ length: 8 }).map((_, ci) => {
              let ghost = '';
              if (ci < cArr.length) ghost = `<span class="a4-ghost cn">${cArr[ci]}</span>`;
              return `<div class="a4-tianzige">${ghost}</div>`;
            }).join('')}
          </div>
        </div>
      </div>
    `;
  }

  function renderPrintTab(body, data, st, meta, appendixPage) {
    const page1 = data.chars.slice(0, 8);
    const page2 = data.chars.slice(8, 15);

    body.innerHTML = `
      <div class="no-print" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-bottom:16px;background:var(--duo-gold-light);border:2px solid var(--duo-gold);border-radius:14px;padding:14px 18px;">
        <div>
          <strong style="font-size:0.98rem;">🖨️ ${meta.title} 쓰기 워크북 (총 ${data.chars.length}단어 · A4 2쪽 구성)</strong>
          <p style="font-size:0.82rem;color:#5c3d00;margin-top:2px;">1쪽(1~8번 단어) + 2쪽(9~15번 단어 &amp; 핵심 문장)으로 깔끔하게 인쇄되거나 PDF로 저장됩니다.</p>
        </div>
        <button class="duo-btn duo-btn-green" onclick="window.print()">🖨️ A4 워크북 인쇄 / PDF 저장</button>
      </div>

      <div class="a4-sheet" id="printableWorkbook">
        <div class="a4-top-bar">
          <div class="a4-title-group">
            <span class="a4-unit-pill">${meta.title} · 1/2쪽</span>
            <h2>단어 쓰기 워크북 (1~8번) <span class="cn" style="font-size:1.1rem;color:#2b9d8f;">${meta.cn}</span></h2>
          </div>
          <div class="a4-student-box">
            <span>학급: <strong>${st.className || '_______'}</strong></span>
            <span>학번: <strong>${st.studentId || '_____'}</strong></span>
            <span>이름: <strong>${st.name || '_______'}</strong></span>
          </div>
        </div>

        <div class="a4-section-title">1. 교과서 부록 ${appendixPage}쪽 &amp; 핵심 단어 쓰기 (1~8번)</div>
        <div class="a4-char-rows">
          ${page1.map((w, i) => renderPrintWordRow(w, i)).join('')}
        </div>

        <div class="a4-page-break"></div>

        <div class="a4-top-bar" style="margin-top:22px;">
          <div class="a4-title-group">
            <span class="a4-unit-pill">${meta.title} · 2/2쪽</span>
            <h2>단어 &amp; 핵심 문장 쓰기 워크북 (9~15번)</h2>
          </div>
          <div class="a4-student-box">
            <span>학급: <strong>${st.className || '_______'}</strong></span>
            <span>이름: <strong>${st.name || '_______'}</strong></span>
          </div>
        </div>

        <div class="a4-section-title">2. ${meta.title} 필수 단어 쓰기 (9~15번)</div>
        <div class="a4-char-rows">
          ${page2.map((w, i) => renderPrintWordRow(w, i + 8)).join('')}
        </div>

        <div class="a4-section-title" style="margin-top:14px;">3. ${meta.title} 핵심 문장 한자 따라 쓰기</div>
        <div class="a4-sentence-rows">
          ${data.sentences.map((s, idx) => `
            <div class="a4-sent-row">
              <div class="a4-sent-prompt">
                <strong>${idx + 1}.</strong> <span class="cn" style="font-weight:900;">${s.cn}</span>
                <span style="color:#1899d6;font-weight:700;margin-left:4px;">${s.py}</span>
                <span style="color:#64748b;font-size:0.76rem;margin-left:4px;">(${s.kr})</span>
              </div>
              <div class="a4-write-line">한자 따라 쓰기: </div>
            </div>
          `).join('')}
        </div>

        <div class="a4-footer">
          천재교과서 고등학교 중국어 · 니하오 듀오 쓰기 워크북 (${meta.title} ${meta.cn} · 15단어)
        </div>
      </div>
    `;
  }

  function setTab(tab) {
    activeSubTab = tab;
    render(document.getElementById('mainContent'));
  }

  function setPracticeMode(mode) {
    practiceMode = mode;
    render(document.getElementById('mainContent'));
  }

  function selectWord(idx) {
    activeWordIdx = idx;
    activeCharIdx = 0;
    render(document.getElementById('mainContent'));
  }

  function selectChar(ci) {
    activeCharIdx = ci;
    render(document.getElementById('mainContent'));
  }

  function setPenColor(col) {
    penColor = col;
    document.querySelectorAll('.pen-swatch').forEach((b) => {
      b.classList.toggle('active', b.getAttribute('onclick')?.includes(col));
    });
  }

  function toggleGuide(val) {
    showGuide = val;
    const c = document.getElementById('hanziCanvas');
    if (c && c._redraw) c._redraw();
  }

  function undoStroke() {
    strokes.pop();
    const c = document.getElementById('hanziCanvas');
    if (c && c._redraw) c._redraw();
  }

  function clearCanvas() {
    strokes = [];
    const c = document.getElementById('hanziCanvas');
    if (c && c._redraw) c._redraw();
  }

  function completeOneWrite() {
    if (strokes.length === 0) {
      App.showToast('✏️ 먼저 田字格 칸에 한자를 직접 따라 써 보세요!');
      return;
    }
    const word = getUnitWbData(activeUnitId).chars[activeWordIdx];
    const wb = getWorkbookState();
    wb.hanziCounts[word.id] = (wb.hanziCounts[word.id] || 0) + 1;
    const count = wb.hanziCounts[word.id];
    syncWorkbookProgress(5);
    AudioEngine.sfxCorrect();
    if (count === 3) {
      AudioEngine.sfxComplete();
      App.showToast(`🌟 '${word.cn}' 3회 쓰기 마스터 완료! (+5 XP)`);
    } else {
      App.showToast(`✅ '${word.cn}' ${count}회 쓰기 기록 완료! (+5 XP)`);
    }
    strokes = [];
    render(document.getElementById('mainContent'));
  }

  return {
    render,
    setUnit,
    setTab,
    setPracticeMode,
    selectWord,
    selectChar,
    setPenColor,
    toggleGuide,
    undoStroke,
    clearCanvas,
    completeOneWrite,
    animateHanzi,
    restartQuiz
  };
})();
