/* ============================================================
   Teacher Score Collection Dashboard
   - KPI overview, 6-domain class mastery chart, filterable table
   - Student detail inspection (wrong answers + core expression)
   - Multi-student submission code batch import (CN1-...)
   - CSV Excel download & Google Sheets Apps Script setup helper
   ============================================================ */

window.TeacherDashboard = (() => {
  let filterClass = 'ALL';
  let filterUnit = 1;
  let searchQuery = '';
  let sortKey = 'studentId';
  let pinBuffer = '';

  function getStagesForUnit(rec, uid) {
    if (rec.unitScores && rec.unitScores[uid]) return rec.unitScores[uid];
    return uid === 1 ? (rec.stages || {}) : {};
  }

  function setUnitFilter(u) {
    filterUnit = Number(u) || 1;
    refresh();
  }

  function isUnlocked() {
    return sessionStorage.getItem('nd_teacher_unlocked') === '1';
  }

  function unlockSession() {
    sessionStorage.setItem('nd_teacher_unlocked', '1');
    pinBuffer = '';
    refresh();
  }

  function lockSession() {
    sessionStorage.removeItem('nd_teacher_unlocked');
    pinBuffer = '';
    App.showToast('🔒 교사 대시보드가 잠겼습니다.');
    refresh();
  }

  function pressPin(digit) {
    if (pinBuffer.length >= 4) return;
    AudioEngine.sfxClick();
    pinBuffer += String(digit);
    updatePinDots();
    if (pinBuffer.length === 4) {
      const cfg = AppStore.loadTeacherConfig();
      if (pinBuffer === (cfg.pin || '1234')) {
        AudioEngine.sfxCorrect();
        unlockSession();
      } else {
        AudioEngine.sfxWrong();
        const err = document.getElementById('pinErrorMsg');
        if (err) err.textContent = '❌ 비밀번호가 일치하지 않습니다. 다시 입력해 주세요.';
        pinBuffer = '';
        setTimeout(updatePinDots, 250);
      }
    }
  }

  function clearPin() {
    pinBuffer = pinBuffer.slice(0, -1);
    updatePinDots();
  }

  function updatePinDots() {
    document.querySelectorAll('.pin-dot').forEach((d, i) => {
      d.classList.toggle('filled', i < pinBuffer.length);
    });
  }

  function renderPinLock(container) {
    const cfg = AppStore.loadTeacherConfig();
    container.innerHTML = `
      <div class="pin-lock-card">
        <div style="font-size:2.6rem;margin-bottom:6px;">🔒</div>
        <h2>교사 대시보드 잠금</h2>
        <p style="color:var(--text-muted);font-size:0.88rem;margin:6px 0 18px;">
          학생 개인 성적 보호를 위해 교사 PIN 4자리를 입력해 주세요.<br/>
          <small style="color:var(--duo-teal-dark);font-weight:800;">(프로토타입 기본 PIN: ${cfg.pin || '1234'} · 대시보드 안에서 변경 가능)</small>
        </p>
        <div class="pin-dots">
          <span class="pin-dot"></span><span class="pin-dot"></span><span class="pin-dot"></span><span class="pin-dot"></span>
        </div>
        <div id="pinErrorMsg" style="min-height:22px;color:var(--duo-red);font-size:0.84rem;font-weight:800;margin-bottom:10px;"></div>
        <div class="pin-keypad">
          ${[1,2,3,4,5,6,7,8,9].map((n) => `<button class="pin-key" onclick="TeacherDashboard.pressPin(${n})">${n}</button>`).join('')}
          <button class="pin-key fn" onclick="TeacherDashboard.clearPin()">⌫</button>
          <button class="pin-key" onclick="TeacherDashboard.pressPin(0)">0</button>
          <button class="pin-key fn" style="background:var(--duo-green-light);color:var(--duo-green-dark);border-color:var(--duo-green);" onclick="TeacherDashboard.quickDemoUnlock()">체험</button>
        </div>
      </div>
    `;
  }

  function quickDemoUnlock() {
    AudioEngine.sfxCorrect();
    unlockSession();
  }

  const STAGE_LABELS = {
    vocab: '단어·성조',
    dialogue: '읽어 보기',
    grammar: '이해하기',
    speaking: '발음·말하기',
    game: '탈출왕 게임',
    workbook: '쓰기 워크북',
    assess: '확인 평가'
  };

  function scorePill(val) {
    if (val === null || val === undefined) return `<span class="score-pill none">미응시</span>`;
    const cls = val >= 85 ? 'high' : val >= 70 ? 'mid' : 'low';
    return `<span class="score-pill ${cls}">${val}점</span>`;
  }

  function render(container) {
    if (!isUnlocked()) {
      renderPinLock(container);
      return;
    }

    const allRecords = AppStore.loadClassRecords();
    const classes = ['ALL', ...Array.from(new Set(allRecords.map((r) => r.className).filter(Boolean))).sort()];

    let filtered = allRecords.filter((r) => {
      if (filterClass !== 'ALL' && r.className !== filterClass) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        return (r.name || '').toLowerCase().includes(q) || (r.studentId || '').toLowerCase().includes(q);
      }
      return true;
    });

    filtered.sort((a, b) => {
      const sa = getStagesForUnit(a, filterUnit);
      const sb = getStagesForUnit(b, filterUnit);
      if (sortKey === 'avg') return (AppStore.calcAvgScore(sb) || 0) - (AppStore.calcAvgScore(sa) || 0);
      if (sortKey === 'xp') return (b.xp || 0) - (a.xp || 0);
      if (sortKey === 'assess') return (sb?.assess || 0) - (sa?.assess || 0);
      return String(a.studentId).localeCompare(String(b.studentId));
    });

    // KPIs
    const totalStudents = filtered.length;
    const avgs = filtered.map((r) => AppStore.calcAvgScore(getStagesForUnit(r, filterUnit))).filter((v) => v !== null);
    const classAvg = avgs.length ? Math.round(avgs.reduce((a, b) => a + b, 0) / avgs.length) : 0;
    const spVals = filtered.map((r) => getStagesForUnit(r, filterUnit)?.speaking).filter((v) => typeof v === 'number');
    const speechAvg = spVals.length ? Math.round(spVals.reduce((a, b) => a + b, 0) / spVals.length) : 0;
    const completedAll = filtered.filter((r) => AppStore.calcCompletionPct(getStagesForUnit(r, filterUnit)) === 100).length;
    const completionRate = totalStudents ? Math.round((completedAll / totalStudents) * 100) : 0;

    // Domain averages
    const domainAvgs = Object.keys(STAGE_LABELS).map((key) => {
      const vals = filtered.map((r) => getStagesForUnit(r, filterUnit)?.[key]).filter((v) => typeof v === 'number');
      const avg = vals.length ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length) : 0;
      return { key, label: STAGE_LABELS[key], avg, count: vals.length };
    });

    const cfg = AppStore.loadTeacherConfig();
    const uMeta = TEXTBOOK_DATA.units.find((u) => u.id === filterUnit) || TEXTBOOK_DATA.units[0];

    container.innerHTML = `
      <div class="teacher-header">
        <div>
          <span style="display:inline-block;background:rgba(255,255,255,0.2);padding:3px 10px;border-radius:999px;font-size:0.76rem;font-weight:800;margin-bottom:6px;">
            교사용 통합 성적 관리 · 전 8과 (현재 조회: ${uMeta.title} ${uMeta.cn})
          </span>
          <h1 style="font-size:1.55rem;font-weight:900;">👩‍🏫 교사 대시보드</h1>
          <p style="font-size:0.86rem;opacity:0.92;margin-top:3px;">
            학생들의 자습 진도, 발음 평가, 단원 확인평가 점수를 한눈에 모아보고 엑셀로 저장하세요.
          </p>
        </div>
        <div class="teacher-actions">
          <button class="duo-btn duo-btn-gold" onclick="TeacherDashboard.openImportModal()">📥 제출 코드 등록</button>
          <button class="duo-btn duo-btn-green" onclick="TeacherDashboard.downloadCSV()">📊 엑셀 저장</button>
          <button class="duo-btn duo-btn-blue" onclick="VocabTools.openPrintVocabQuiz()">📝 단어 시험지</button>
          <button class="duo-btn duo-btn-outline" onclick="TeacherDashboard.openDeployModal()">🌐 배포 &amp; QR</button>
          <button class="duo-btn duo-btn-outline" onclick="TeacherDashboard.openSettingsModal()">⚙️ 시험모드·PIN</button>
          <button class="duo-btn duo-btn-outline" onclick="TeacherDashboard.lockSession()">🔒 잠금</button>
        </div>
      </div>

      <!-- Exam Mode Status Strip -->
      <div class="exam-banner ${cfg.examMode ? 'active' : ''}">
        <div>
          <strong>${cfg.examMode ? '🎯 형성평가 시험 모드 ON (확인하기 1회 응시 제한 · 힌트 숨김)' : '📘 자습 모드 ON (자유 반복 학습 · 즉시 해설 제공)'}</strong>
          <div style="font-size:0.78rem;opacity:0.88;">수행평가나 쪽지시험 시 시험 모드를 켜면 7번 [확인하기]가 1회 제한 평가로 전환됩니다.</div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="duo-btn ${cfg.examMode ? 'duo-btn-red' : 'duo-btn-purple'}" style="padding:8px 14px;font-size:0.82rem;" onclick="TeacherDashboard.toggleExamMode()">
            ${cfg.examMode ? '자습 모드로 전환' : '🎯 시험 모드 켜기'}
          </button>
          <button class="duo-btn duo-btn-outline" style="padding:8px 12px;font-size:0.8rem;" onclick="TeacherDashboard.resetMyExamAttempt()">🔄 시험 잠금 해제</button>
        </div>
      </div>

      <div class="kpi-grid">
        <div class="kpi-card">
          <div class="kpi-label">집계 학생 수</div>
          <div class="kpi-value" style="color:#4f46e5;">${totalStudents}명</div>
          <div class="kpi-sub">${filterClass === 'ALL' ? '전체 학급 기준' : filterClass + ' 기준'}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">학급 종합 평균</div>
          <div class="kpi-value" style="color:var(--duo-green-dark);">${classAvg}점</div>
          <div class="kpi-sub">7개 학습 영역 평균</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">발음 따라 말하기 평균</div>
          <div class="kpi-value" style="color:var(--duo-orange);">${speechAvg}점</div>
          <div class="kpi-sub">AI 음성인식 말하기 연습</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">제1과 완전 이수율</div>
          <div class="kpi-value" style="color:var(--duo-blue-dark);">${completionRate}%</div>
          <div class="kpi-sub">${completedAll}/${totalStudents}명 전 단계 완료</div>
        </div>
      </div>

      <div class="dashboard-panel">
        <div class="panel-head">
          <h3>📈 영역별 학급 성취도</h3>
          <span style="font-size:0.78rem;color:var(--text-muted);font-weight:700;">
            ${cfg.webhookUrl ? '🟢 구글 시트 웹훅 연결됨' : '🟡 로컬 + 제출 코드 모드 (구글 시트 실시간 연동 가능)'}
          </span>
        </div>
        <div class="mastery-bars">
          ${domainAvgs.map((d) => `
            <div class="mastery-item">
              <div class="mastery-item-head">
                <span>${d.label}</span>
                <strong>${d.avg}점 (${d.count}명)</strong>
              </div>
              <div class="progress-track">
                <div class="progress-fill" style="width:${d.avg}%;background:${d.avg >= 85 ? 'var(--duo-green)' : d.avg >= 70 ? 'var(--duo-gold)' : 'var(--duo-red)'};"></div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="dashboard-panel">
        <div class="panel-head">
          <h3>📋 ${uMeta.title} 학생별 성적 현황 (행 클릭 시 상세 보기)</h3>
          <div class="filter-row">
            <select class="input-field" onchange="TeacherDashboard.setUnitFilter(this.value)">
              ${TEXTBOOK_DATA.units.map((u) => `<option value="${u.id}" ${u.id === filterUnit ? 'selected' : ''}>${u.title} ${u.cn}</option>`).join('')}
            </select>
            <select class="input-field" onchange="TeacherDashboard.setClassFilter(this.value)">
              ${classes.map((c) => `<option value="${c}" ${c === filterClass ? 'selected' : ''}>${c === 'ALL' ? '전체 반' : c}</option>`).join('')}
            </select>
            <input type="text" class="input-field" placeholder="학번 또는 이름 검색..." value="${searchQuery}" oninput="TeacherDashboard.setSearch(this.value)" />
            <select class="input-field" onchange="TeacherDashboard.setSort(this.value)">
              <option value="studentId" ${sortKey === 'studentId' ? 'selected' : ''}>학번순</option>
              <option value="avg" ${sortKey === 'avg' ? 'selected' : ''}>평균 높은순</option>
              <option value="assess" ${sortKey === 'assess' ? 'selected' : ''}>확인평가순</option>
              <option value="xp" ${sortKey === 'xp' ? 'selected' : ''}>XP 높은순</option>
            </select>
            <button class="duo-btn duo-btn-outline" style="padding:8px 12px;font-size:0.8rem;" onclick="TeacherDashboard.toggleDemoReset()">🧹 샘플 초기화</button>
          </div>
        </div>

        <div class="score-table-wrap">
          <table class="score-table">
            <thead>
              <tr>
                <th>반</th>
                <th>학번</th>
                <th>이름</th>
                <th>완료율</th>
                <th>평균</th>
                <th>단어</th>
                <th>회화</th>
                <th>어법</th>
                <th>발음</th>
                <th>탈출왕</th>
                <th>쓰기워크북</th>
                <th>확인평가</th>
                <th>XP</th>
                <th>최근 제출</th>
              </tr>
            </thead>
            <tbody>
              ${filtered.length ? filtered.map((r, idx) => {
                const st = getStagesForUnit(r, filterUnit);
                const avg = AppStore.calcAvgScore(st);
                const pct = AppStore.calcCompletionPct(st);
                return `
                  <tr onclick="TeacherDashboard.openStudentDetail('${r.studentId}', '${r.name.replace(/'/g, "\\'")}')">
                    <td><strong>${r.className}</strong></td>
                    <td>${r.studentId}</td>
                    <td>
                      <strong>${r.name}</strong>
                      ${r.isDemo ? '<span style="font-size:0.68rem;color:#94a3b8;margin-left:3px;">(샘플)</span>' : '<span style="font-size:0.68rem;color:var(--duo-green-dark);margin-left:3px;">●실제</span>'}
                    </td>
                    <td><strong>${pct}%</strong></td>
                    <td>${scorePill(avg)}</td>
                    <td>${scorePill(st?.vocab)}</td>
                    <td>${scorePill(st?.dialogue)}</td>
                    <td>${scorePill(st?.grammar)}</td>
                    <td>${scorePill(st?.speaking)}</td>
                    <td>${scorePill(st?.game)}</td>
                    <td>${scorePill(st?.workbook)}</td>
                    <td>${scorePill(st?.assess)}</td>
                    <td><strong>⚡${r.xp || 0}</strong></td>
                    <td style="font-size:0.76rem;color:var(--text-muted);">${r.updatedAt || '-'}</td>
                  </tr>
                `;
              }).join('') : `
                <tr><td colspan="14" style="padding:28px;color:var(--text-muted);">표시할 학생 기록이 없습니다. 학생 모드에서 학습하거나 제출 코드를 등록해 보세요.</td></tr>
              `}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function refresh() {
    const mc = document.getElementById('mainContent');
    if (mc) render(mc);
  }

  function setClassFilter(val) { filterClass = val; refresh(); }
  function setSearch(val) { searchQuery = val; refresh(); }
  function setSort(val) { sortKey = val; refresh(); }

  function downloadCSV() {
    const records = AppStore.loadClassRecords();
    AppStore.exportCSV(records);
    App.showToast('📊 엑셀(CSV) 성적표 파일이 다운로드되었습니다!');
  }

  function toggleDemoReset() {
    App.openModal(`
      <h3>🧹 성적표 데이터 관리</h3>
      <p class="modal-desc">프로토타입 체험용 샘플 학생 5명의 데이터를 유지하거나 비울 수 있습니다.</p>
      <div style="display:flex;flex-direction:column;gap:10px;">
        <button class="duo-btn duo-btn-blue" onclick="AppStore.resetDemoClass(true); App.closeModal(); TeacherDashboard.refresh(); App.showToast('샘플 학생 5명 복원 완료!');">
          👥 샘플 학급 데이터 복원 (체험용)
        </button>
        <button class="duo-btn duo-btn-red" onclick="AppStore.resetDemoClass(false); App.closeModal(); TeacherDashboard.refresh(); App.showToast('샘플 제거 완료! 실제 학생 기록만 유지됩니다.');">
          🗑️ 샘플 학생 모두 제거 (실제 학급 운영용)
        </button>
        <button class="duo-btn duo-btn-outline" onclick="App.closeModal()">닫기</button>
      </div>
    `);
  }

  function openStudentDetail(studentId, name) {
    const rec = AppStore.loadClassRecords().find((r) => r.studentId === studentId && r.name === name);
    if (!rec) return;
    const avg = AppStore.calcAvgScore(rec.stages);
    const wrongs = rec.wrongNotes || [];
    const phrase = rec.corePhrase || {};
    App.openModal(`
      <h3>👤 ${rec.className} ${rec.studentId} ${rec.name}</h3>
      <p class="modal-desc">종합 평균 <strong>${avg ?? '-'}점</strong> · 누적 <strong>⚡${rec.xp || 0} XP</strong> · 최근 기록 ${rec.updatedAt || '-'}</p>

      <div style="background:var(--bg-soft);border-radius:14px;padding:14px;margin-bottom:14px;">
        <strong style="font-size:0.86rem;">✍️ 핵심 표현 한마디 (교과서 28쪽)</strong>
        <p style="margin-top:6px;font-size:1.1rem;font-weight:900;" class="cn">
          ${phrase.hanzi ? `${phrase.hanzi} <span style="color:var(--duo-blue-dark);font-size:0.9rem;">(${phrase.pinyin || ''})</span>` : '<span style="color:var(--text-light);font-size:0.86rem;">아직 작성하지 않음</span>'}
        </p>
      </div>

      <div style="margin-bottom:16px;">
        <strong style="font-size:0.86rem;">📌 주요 오답 문항 (${wrongs.length}건)</strong>
        ${wrongs.length ? `
          <ul style="list-style:none;margin-top:8px;display:flex;flex-direction:column;gap:8px;">
            ${wrongs.map((w) => `
              <li style="border:2px solid #fee2e2;background:#fff5f5;border-radius:10px;padding:8px 12px;font-size:0.84rem;">
                <strong class="cn" style="font-size:1rem;">${w.cn}</strong>
                <span style="color:var(--duo-blue-dark);font-weight:800;margin-left:6px;">${w.py || ''}</span>
                <div style="color:var(--text-muted);font-size:0.78rem;">${w.kr || ''} ${w.prompt ? `· (${w.prompt})` : ''}</div>
              </li>
            `).join('')}
          </ul>
        ` : `<p style="font-size:0.84rem;color:var(--duo-green-dark);margin-top:6px;font-weight:700;">🎉 기록된 오답이 없습니다!</p>`}
      </div>

      <button class="duo-btn duo-btn-blue full-width" onclick="App.closeModal()">확인</button>
    `);
  }

  function openImportModal() {
    App.openModal(`
      <h3>📥 학생 제출 코드 일괄 등록</h3>
      <p class="modal-desc">
        학생들이 [📤 점수 제출]로 복사해 보낸 <strong>CN1-...</strong> 코드를 아래에 붙여넣으세요.<br/>
        여러 학생의 코드를 한 줄에 하나씩 붙여넣으면 한꺼번에 성적표에 합산됩니다!
      </p>
      <div class="form-group">
        <label>제출 코드 붙여넣기 (여러 줄 가능)</label>
        <textarea id="batchCodeInput" rows="6" placeholder="CN1-eyJpIjoiMTAxMDEi...&#10;CN1-eyJpIjoiMTAxMDIi..."></textarea>
      </div>
      <div style="display:flex;gap:10px;">
        <button class="duo-btn duo-btn-green full-width" onclick="TeacherDashboard.processBatchImport()">✅ 성적표에 반영</button>
        <button class="duo-btn duo-btn-outline" onclick="App.closeModal()">취소</button>
      </div>
    `);
  }

  function processBatchImport() {
    const raw = (document.getElementById('batchCodeInput')?.value || '').trim();
    if (!raw) {
      App.showToast('제출 코드를 입력해 주세요.');
      return;
    }
    const tokens = raw.split(/\s+/).filter((t) => t.startsWith('CN1-'));
    let ok = 0;
    let fail = 0;
    for (const tk of tokens) {
      try {
        const rec = AppStore.decodeSubmission(tk);
        AppStore.upsertClassRecord(rec);
        ok++;
      } catch (_) {
        fail++;
      }
    }
    App.closeModal();
    refresh();
    App.showToast(ok > 0 ? `✅ 학생 ${ok}명의 점수가 성적표에 등록되었습니다!${fail ? ` (실패 ${fail}건)` : ''}` : '❌ 올바른 CN1- 코드를 찾지 못했습니다.');
  }

  function openWebhookModal() {
    const cfg = AppStore.loadTeacherConfig();
    const appsScriptSample = `function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var d = JSON.parse(e.postData.contents);
  var s = d.stages || {};
  sheet.appendRow([new Date(), d.className, d.studentId, d.name, d.xp, s.vocab||'', s.dialogue||'', s.grammar||'', s.speaking||'', s.game||'', s.assess||'']);
  return ContentService.createTextOutput('OK');
}`;
    App.openModal(`
      <h3>🔗 구글 스프레드시트 실시간 자동 취합 설정</h3>
      <p class="modal-desc">
        서버 비용 없이 구글 스프레드시트에 학생 점수를 실시간으로 모을 수 있습니다.
        구글 시트 → <strong>확장 프로그램 → Apps Script</strong>에 아래 코드를 붙여넣고 웹 앱으로 배포한 URL을 입력해 주세요.
      </p>
      <div class="code-box">${appsScriptSample.replace(/</g, '&lt;')}</div>
      <div class="form-group">
        <label>Google Apps Script 웹 앱 URL (선택 사항)</label>
        <input id="webhookUrlInput" type="url" placeholder="https://script.google.com/macros/s/.../exec" value="${cfg.webhookUrl || ''}" />
      </div>
      <div style="display:flex;gap:10px;">
        <button class="duo-btn duo-btn-green full-width" onclick="TeacherDashboard.saveWebhook()">💾 연동 URL 저장</button>
        <button class="duo-btn duo-btn-outline" onclick="App.closeModal()">닫기</button>
      </div>
    `);
  }

  function saveWebhook() {
    const url = (document.getElementById('webhookUrlInput')?.value || '').trim();
    const cfg = AppStore.loadTeacherConfig();
    cfg.webhookUrl = url;
    AppStore.saveTeacherConfig(cfg);
    App.closeModal();
    refresh();
    App.showToast(url ? '🔗 구글 시트 자동 전송 URL이 저장되었습니다!' : '웹훅 연결이 해제되었습니다.');
  }

  function toggleExamMode() {
    const cfg = AppStore.loadTeacherConfig();
    cfg.examMode = !cfg.examMode;
    AppStore.saveTeacherConfig(cfg);
    refresh();
    App.showToast(cfg.examMode ? '🎯 형성평가 시험 모드가 켜졌습니다! (확인하기 1회 제한)' : '📘 일반 자습 모드로 전환되었습니다.');
  }

  function resetMyExamAttempt() {
    const st = App.getState();
    st.examAttempted = {};
    AppStore.saveStudent(st);
    App.showToast('🔄 현재 기기의 전 단원 확인하기 시험 잠금을 해제했습니다.');
  }

  function openSettingsModal() {
    const cfg = AppStore.loadTeacherConfig();
    App.openModal(`
      <h3>⚙️ 교사 대시보드 설정 (PIN · 구글 시트)</h3>
      <div class="form-group">
        <label>교사 대시보드 PIN 비밀번호 (숫자 4자리)</label>
        <input id="newPinInput" type="text" maxlength="4" pattern="[0-9]{4}" value="${cfg.pin || '1234'}" />
      </div>
      <div class="form-group">
        <label>구글 스프레드시트 Apps Script 웹훅 URL (선택)</label>
        <input id="settingsWebhookInput" type="url" placeholder="https://script.google.com/macros/s/.../exec" value="${cfg.webhookUrl || ''}" />
      </div>
      <div style="display:flex;gap:8px;margin-bottom:10px;">
        <button class="duo-btn duo-btn-green full-width" onclick="TeacherDashboard.saveTeacherSettings()">💾 설정 저장</button>
        <button class="duo-btn duo-btn-outline" onclick="TeacherDashboard.openWebhookModal()">📜 Apps Script 코드 보기</button>
      </div>
      <button class="duo-btn duo-btn-outline full-width" onclick="App.closeModal()">닫기</button>
    `);
  }

  function saveTeacherSettings() {
    const pin = (document.getElementById('newPinInput')?.value || '').trim();
    if (!/^\d{4}$/.test(pin)) {
      App.showToast('❌ PIN은 숫자 4자리로 입력해 주세요.');
      return;
    }
    const url = (document.getElementById('settingsWebhookInput')?.value || '').trim();
    const cfg = AppStore.loadTeacherConfig();
    cfg.pin = pin;
    cfg.webhookUrl = url;
    AppStore.saveTeacherConfig(cfg);
    App.closeModal();
    refresh();
    App.showToast(`✅ 설정 저장 완료! (PIN: ${pin})`);
  }

  function openDeployModal() {
    const defaultUrl = window.location.href;
    App.openModal(`
      <h3>🌐 학생 스마트폰 접속 배포 &amp; QR 코드 공유</h3>
      <p class="modal-desc">
        이 앱은 서버가 필요 없는 100% 정적 웹 앱입니다. 폴더(<code>chinese-textbook-app</code>)를 무료 호스팅에 올리면 학생들이 폰·태블릿에서 QR 코드만 찍고 바로 학습할 수 있습니다!
      </p>
      <div style="background:var(--bg-soft);border:2px solid var(--border);border-radius:14px;padding:12px 14px;margin-bottom:14px;font-size:0.84rem;">
        <strong>🚀 가장 쉬운 1분 무료 배포 방법 (Netlify Drop / GitHub Pages)</strong>
        <ol style="margin:6px 0 0 18px;line-height:1.7;">
          <li><strong>Netlify Drop</strong>(<code>app.netlify.com/drop</code>)에 접속해 <code>chinese-textbook-app</code> 폴더를 그대로 드래그&amp;드롭합니다.</li>
          <li>발급된 <code>https://...netlify.app</code> 주소를 아래 칸에 붙여넣으면 학생용 QR 코드가 즉시 생성됩니다.</li>
          <li>HTTPS 주소이므로 학생 스마트폰의 <strong>AI 마이크 발음 인식</strong>도 100% 정상 작동합니다!</li>
        </ol>
      </div>
      <div class="form-group">
        <label>배포된 학습 앱 URL 입력 (QR 코드 자동 갱신)</label>
        <input id="qrUrlInput" type="url" value="${defaultUrl}" oninput="TeacherDashboard.updateQrPreview(this.value)" />
      </div>
      <div style="text-align:center;margin:12px 0;">
        <div id="qrCanvasBox" style="display:inline-flex;align-items:center;justify-content:center;width:196px;height:196px;border:3px solid var(--border);border-radius:14px;padding:8px;background:#fff;"></div>
        <div style="font-size:0.78rem;color:var(--text-muted);margin-top:4px;">교실 TV·칠판에 띄워두면 학생들이 카메라로 스캔해 바로 접속합니다.</div>
      </div>
      <button class="duo-btn duo-btn-blue full-width" onclick="App.closeModal()">닫기</button>
    `);
    updateQrPreview(defaultUrl);
  }

  function updateQrPreview(url) {
    const box = document.getElementById('qrCanvasBox');
    if (!box || !url || !url.trim()) return;
    box.innerHTML = '';
    if (typeof window.QRCode !== 'undefined') {
      new window.QRCode(box, { text: url.trim(), width: 172, height: 172, colorDark: '#1e293b', colorLight: '#ffffff' });
    } else {
      box.innerHTML = `<img src="https://api.qrserver.com/v1/create-qr-code/?size=172x172&data=${encodeURIComponent(url.trim())}" alt="QR" style="width:172px;height:172px;" />`;
    }
  }

  return {
    render,
    refresh,
    pressPin,
    clearPin,
    quickDemoUnlock,
    lockSession,
    toggleExamMode,
    resetMyExamAttempt,
    openSettingsModal,
    saveTeacherSettings,
    openDeployModal,
    updateQrPreview,
    setUnitFilter,
    setClassFilter,
    setSearch,
    setSort,
    downloadCSV,
    toggleDemoReset,
    openStudentDetail,
    openImportModal,
    processBatchImport,
    openWebhookModal,
    saveWebhook
  };
})();
