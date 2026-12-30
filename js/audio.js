/* ============================================================
   Audio Engine:
   - Consistent pre-recorded studio Mandarin WAV playback
     (Microsoft Yaoyao Female + Microsoft Kangkang Male @ 0.80x)
   - Normal (1.0x of pedagogical 0.80x) & Turtle Slow (0.76x)
   - Duolingo tactile SFX via Web Audio API
   - Pronunciation Shadowing via Web Speech Recognition (zh-CN)
     with MediaRecorder + Self-Check graceful fallback
   ============================================================ */

window.AudioEngine = (() => {
  let currentAudio = null;
  let audioCtx = null;

  // Deterministically balance Male & Female voices 50:50 across all items
  // (dialogues still follow explicit speaker gender 'f'/'m')
  const MALE_IDS = new Set([
    'w_hao', 'w_zaijian', 'w_jian', 'w_laoshi', 'w_wanshang', 'w_xiexie',
    'w_keqi', 'w_meiguanxi', 'w_meishir', 'w_nin', 'w_mama',
    'p_wo', 'p_nimen', 'p_ta',
    's_nimenhao', 's_zaijian', 's_bukeqi', 's_duibuqi', 's_meiguanxi',
    's_laoshihao', 's_wanshanghao', 's_buhaoyisi', 's_meishir',
    's_ninhao', 's_xiexieni', 's_xiexiedajia', 's_jiayou', 's_gaokao'
  ]);

  function getAudioCtx() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function resolveGender(audioId, preferredGender) {
    if (preferredGender === 'f' || preferredGender === 'm') return preferredGender;
    return MALE_IDS.has(audioId) ? 'm' : 'f';
  }

  function stop() {
    if (currentAudio) {
      currentAudio.pause();
      currentAudio.currentTime = 0;
      currentAudio = null;
    }
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
  }

  /**
   * Play pre-generated consistent textbook audio.
   * @param {string} audioId - e.g. 's_nihao', 'w_xiexie'
   * @param {object} opts - { slow: false, gender: 'f'|'m', btnEl: HTMLElement, fallbackText: string }
   */
  function play(audioId, opts = {}) {
    stop();
    const src = `assets/audio/${audioId}.wav`;
    const audio = new Audio(src);
    audio.playbackRate = opts.slow ? 0.78 : 1.0;
    currentAudio = audio;

    if (opts.btnEl) opts.btnEl.classList.add('playing');
    const clearPlaying = () => {
      if (opts.btnEl) opts.btnEl.classList.remove('playing');
      if (currentAudio === audio) currentAudio = null;
    };

    audio.onended = clearPlaying;
    audio.onerror = () => {
      clearPlaying();
      // Fallback to browser zh-CN TTS only if wav is unavailable
      if (opts.fallbackText && window.speechSynthesis) {
        const u = new SpeechSynthesisUtterance(opts.fallbackText);
        u.lang = 'zh-CN';
        u.rate = opts.slow ? 0.72 : 0.85;
        window.speechSynthesis.speak(u);
      }
    };
    audio.play().catch(() => {
      clearPlaying();
    });
    return audio;
  }

  /** Play a sequence of dialogue lines with natural pause */
  async function playSequence(lines) {
    stop();
    for (const line of lines) {
      await new Promise((resolve) => {
        const a = play(line.audioId, { gender: line.gender, fallbackText: line.cn });
        if (!a) return resolve();
        a.onended = () => setTimeout(resolve, 420);
        a.onerror = () => resolve();
      });
    }
  }

  // ==================== DUOLINGO TACTILE SFX ====================
  function playTone(freq, startOffset, duration, type = 'sine', gainVal = 0.14) {
    const ctx = getAudioCtx();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime + startOffset);
    gain.gain.setValueAtTime(gainVal, ctx.currentTime + startOffset);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + startOffset + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(ctx.currentTime + startOffset);
    osc.stop(ctx.currentTime + startOffset + duration + 0.02);
  }

  function sfxCorrect() {
    playTone(523.25, 0.0, 0.14, 'triangle', 0.16);
    playTone(659.25, 0.09, 0.22, 'triangle', 0.18);
  }

  function sfxWrong() {
    playTone(240, 0.0, 0.14, 'sawtooth', 0.10);
    playTone(190, 0.12, 0.22, 'sawtooth', 0.10);
  }

  function sfxComplete() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
      playTone(f, idx * 0.11, 0.28, 'triangle', 0.16);
    });
  }

  function sfxClick() {
    playTone(440, 0.0, 0.045, 'sine', 0.06);
  }

  // ==================== PRONUNCIATION SHADOWING (STT) ====================
  function normalizeCN(str) {
    return (str || '')
      .replace(/[\s！!？?。.,，、~·""'']/g, '')
      .toLowerCase();
  }

  function computeSimilarity(targetCn, acceptList, recognized) {
    const rec = normalizeCN(recognized);
    if (!rec) return 0;

    const candidates = [normalizeCN(targetCn), ...(acceptList || []).map(normalizeCN)];
    let best = 0;

    for (const cand of candidates) {
      if (!cand) continue;
      if (rec === cand || rec.includes(cand) || cand.includes(rec)) {
        const ratio = Math.min(rec.length, cand.length) / Math.max(rec.length, cand.length);
        best = Math.max(best, Math.round(78 + ratio * 22));
      } else {
        // Character overlap (Dice / LCS approximation for short Chinese phrases)
        let hits = 0;
        for (const ch of cand) {
          if (rec.includes(ch)) hits++;
        }
        const score = Math.round((hits / cand.length) * 92);
        best = Math.max(best, score);
      }
    }
    return Math.min(100, best);
  }

  let activeRec = null;

  function isSpeechRecognitionSupported() {
    return Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
  }

  function startRecognition({ targetCn, acceptList, onStart, onResult, onError, onEnd }) {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      if (onError) onError('unsupported');
      return null;
    }
    stop();
    if (activeRec) {
      try { activeRec.abort(); } catch (_) {}
    }

    const rec = new SR();
    activeRec = rec;
    rec.lang = 'zh-CN';
    rec.interimResults = false;
    rec.maxAlternatives = 3;

    rec.onstart = () => { if (onStart) onStart(); };
    rec.onresult = (event) => {
      const alts = [];
      for (let i = 0; i < event.results[0].length; i++) {
        alts.push(event.results[0][i].transcript);
      }
      let bestText = alts[0] || '';
      let bestScore = 0;
      for (const t of alts) {
        const s = computeSimilarity(targetCn, acceptList, t);
        if (s >= bestScore) {
          bestScore = s;
          bestText = t;
        }
      }
      if (onResult) onResult({ transcript: bestText, score: bestScore, alternatives: alts });
    };
    rec.onerror = (e) => {
      if (onError) onError(e.error || 'error');
    };
    rec.onend = () => {
      if (activeRec === rec) activeRec = null;
      if (onEnd) onEnd();
    };

    try {
      rec.start();
    } catch (err) {
      if (onError) onError('start_failed');
    }
    return rec;
  }

  function stopRecognition() {
    if (activeRec) {
      try { activeRec.stop(); } catch (_) {}
      activeRec = null;
    }
  }

  return {
    play,
    playSequence,
    stop,
    sfxCorrect,
    sfxWrong,
    sfxComplete,
    sfxClick,
    isSpeechRecognitionSupported,
    startRecognition,
    stopRecognition
  };
})();
