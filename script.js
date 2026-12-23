(() => {
  'use strict';

  // --- DOM Elements ---
  const canvas = document.getElementById('game-canvas');
  const ctx = canvas.getContext('2d');

  const hud = document.getElementById('hud');
  const hudLevel = document.getElementById('hud-level');
  const hudScore = document.getElementById('hud-score');
  const hudTime = document.getElementById('hud-time');
  const hudProgressFill = document.getElementById('hud-progress-fill');
  const hudPressureFill = document.getElementById('hud-pressure-fill');

  const btnMute = document.getElementById('btn-mute');
  const muteIcon = document.getElementById('mute-icon');
  const btnPause = document.getElementById('btn-pause');

  const overlayMenu = document.getElementById('overlay-menu');
  const overlayChapters = document.getElementById('overlay-chapters');
  const overlayDialogue = document.getElementById('overlay-dialogue');
  const overlayBriefing = document.getElementById('overlay-briefing');
  const overlayComplete = document.getElementById('overlay-complete');
  const overlayPause = document.getElementById('overlay-pause');
  const overlayGameOver = document.getElementById('overlay-gameover');
  const overlayVictory = document.getElementById('overlay-victory');
  const menuBest = document.getElementById('menu-best');

  const chapterListEl = document.getElementById('chapter-list');
  const vnSpeakerBadge = document.getElementById('vn-speaker-badge');
  const vnPortraitChar = document.getElementById('vn-portrait-char');
  const vnChapterTag = document.getElementById('vn-chapter-tag');
  const vnSpeaker = document.getElementById('vn-speaker');
  const vnText = document.getElementById('vn-text');

  const briefingSeal = document.getElementById('briefing-seal');
  const briefingChapterNum = document.getElementById('briefing-chapter-num');
  const briefingTitle = document.getElementById('briefing-title');
  const briefingSummary = document.getElementById('briefing-summary');
  const briefingBpms = document.getElementById('briefing-bpms');
  const briefingTime = document.getElementById('briefing-time');
  const briefingDist = document.getElementById('briefing-dist');

  const completeTitle = document.getElementById('complete-title');
  const completeStars = document.getElementById('complete-stars');
  const completeNote = document.getElementById('complete-note');
  const lcScore = document.getElementById('lc-score');
  const lcTime = document.getElementById('lc-time');
  const lcSeals = document.getElementById('lc-seals');
  const btnLcNext = document.getElementById('btn-lc-next');

  const goReason = document.getElementById('gameover-reason');
  const goScore = document.getElementById('go-score');
  const goLevel = document.getElementById('go-level');
  const goBest = document.getElementById('go-best');

  const vicScore = document.getElementById('vic-score');
  const vicSeals = document.getElementById('vic-seals');
  const vicBest = document.getElementById('vic-best');

  const touchControls = document.getElementById('touch-controls');

  // --- Constants & Chapter Config ---
  const MIN_BPM = 60;
  const MAX_BPM = 160;
  const BEST_SCORE_KEY = 'calligraphy_metronome_best';
  const PROGRESS_KEY = 'calligraphy_metronome_progress';

  const CHARACTERS = {
    Suzu: { glyph: '鈴', cls: 'speaker-suzu' },
    'Master Haku': { glyph: '白', cls: 'speaker-haku' },
    Ren: { glyph: '蓮', cls: 'speaker-ren' },
    Tick: { glyph: '拍', cls: 'speaker-tick' },
  };

  const LEVELS = [
    {
      name: 'First Stroke',
      seal: '一',
      summary: 'Learn the rhythm of the ruled scroll and keep the brass weight inside the gold band.',
      distance: 3600,
      timeLimit: 48,
      baseSpeed: 118,
      tolerance: 13.5,
      laneTargets: [78, 106, 134],
      blotInterval: 2.0,
      dropInterval: 1.15,
      sealInterval: 4.6,
      dialogue: [
        { speaker: 'Master Haku', text: 'Before ink touches paper, the wrist must hear the beat. Today you take your first stroke.' },
        { speaker: 'Suzu', text: 'The brass pendulum feels alive! It keeps leaning faster when I switch lanes.' },
        { speaker: 'Tick', text: 'Tick-tock! Slide my weight left or right until the pin sits inside the gold band.' },
        { speaker: 'Ren', text: 'Careful, Suzu. Drift off the tempo and the inkwell pressure climbs fast.' },
      ],
    },
    {
      name: 'Two Hands Two Tempos',
      seal: '二',
      summary: 'Wider tempo gaps test your transitions between slow, steady, and brisk lanes.',
      distance: 4300,
      timeLimit: 49,
      baseSpeed: 130,
      tolerance: 12,
      laneTargets: [72, 110, 144],
      blotInterval: 1.65,
      dropInterval: 1.1,
      sealInterval: 4.4,
      dialogue: [
        { speaker: 'Ren', text: 'The outer lanes pull far apart here. One hand guides the lane, the other tunes the weight.' },
        { speaker: 'Suzu', text: 'Two hands, two tempos... like weaving two ribbons at once.' },
        { speaker: 'Tick', text: 'Gold means cool pressure and swift feet. Listen closely when I chime!' },
        { speaker: 'Master Haku', text: 'Good. Now let your breath bridge the silence between beats.' },
      ],
    },
    {
      name: 'The Great Blot',
      seal: '三',
      summary: 'Heavy ink blots spill across the scroll. Switch early to protect your pressure gauge.',
      distance: 4900,
      timeLimit: 50,
      baseSpeed: 140,
      tolerance: 11,
      laneTargets: [70, 112, 148],
      blotInterval: 1.32,
      dropInterval: 1.0,
      sealInterval: 4.2,
      dialogue: [
        { speaker: 'Suzu', text: 'The ink is pooling into huge blots! Did the courier spill the master jar?' },
        { speaker: 'Ren', text: 'Stay light on your hops. One blot can jolt the rig and spike the inkwell.' },
        { speaker: 'Tick', text: 'Wax seals calm the pressure and grant a golden surge—grab them when you can!' },
        { speaker: 'Master Haku', text: 'Even a storm of ink parts before a steady hand. Ride cleanly through.' },
      ],
    },
    {
      name: 'Midnight Cadence',
      seal: '四',
      summary: 'A swift evening scroll with tighter tolerance and sharper lane shifts.',
      distance: 5500,
      timeLimit: 52,
      baseSpeed: 150,
      tolerance: 10,
      laneTargets: [66, 114, 152],
      blotInterval: 1.18,
      dropInterval: 0.95,
      sealInterval: 4.0,
      dialogue: [
        { speaker: 'Master Haku', text: 'The lanterns burn low. At midnight, only the metronome marks the hour.' },
        { speaker: 'Suzu', text: 'The gold band feels narrower in the dark, yet the rhythm sounds clearer than ever.' },
        { speaker: 'Tick', text: 'Every crisp tick echoes across the hall. Don’t lose heart if you wobble!' },
        { speaker: 'Ren', text: 'Hold this cadence and we will reach the final gate before dawn.' },
      ],
    },
    {
      name: "The Master's Scroll",
      seal: '五',
      summary: 'The grand finale scroll. Balance speed, tempo, and grace to earn the Master’s seal.',
      distance: 6200,
      timeLimit: 54,
      baseSpeed: 158,
      tolerance: 9.5,
      laneTargets: [64, 116, 154],
      blotInterval: 1.08,
      dropInterval: 0.9,
      sealInterval: 3.8,
      dialogue: [
        { speaker: 'Master Haku', text: 'You have carried Suzu, Ren, and Tick this far. Before you lies the Master’s Scroll.' },
        { speaker: 'Ren', text: 'Every tempo, every blot, all at once. Show him what you learned.' },
        { speaker: 'Tick', text: 'I’ll swing as true as brass allows. Let’s finish this song together!' },
        { speaker: 'Suzu', text: 'Deep breath. Steady wrist. Here comes the final stroke!' },
      ],
    },
  ];

  // --- WebAudio Engine ---
  class AudioEngine {
    constructor() {
      this.ctx = null;
      this.muted = false;
    }

    ensureContext() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) {
          this.ctx = new AudioCtx();
        }
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
    }

    toggleMute() {
      this.muted = !this.muted;
      return this.muted;
    }

    playTick(inGoldBand, accent) {
      if (this.muted || !this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = inGoldBand ? 'triangle' : 'square';
      const baseFreq = accent ? 680 : 520;
      osc.frequency.setValueAtTime(inGoldBand ? baseFreq : baseFreq * 0.72, now);
      osc.frequency.exponentialRampToValueAtTime(160, now + 0.045);

      gain.gain.setValueAtTime(inGoldBand ? 0.14 : 0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.06);
    }

    playSwitch() {
      if (this.muted || !this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(240, now);
      osc.frequency.exponentialRampToValueAtTime(420, now + 0.08);
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.1);
    }

    playDrop() {
      if (this.muted || !this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.09);
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.14);
    }

    playSeal() {
      if (this.muted || !this.ctx) return;
      const now = this.ctx.currentTime;
      [523.25, 659.25, 783.99].forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.045);
        gain.gain.setValueAtTime(0.14, now + idx * 0.045);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.045 + 0.35);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now + idx * 0.045);
        osc.stop(now + idx * 0.045 + 0.36);
      });
    }

    playBlot() {
      if (this.muted || !this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(140, now);
      osc.frequency.exponentialRampToValueAtTime(48, now + 0.18);
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.22);
    }

    playLevelClear() {
      if (this.muted || !this.ctx) return;
      const now = this.ctx.currentTime;
      [392, 493.88, 587.33, 783.99].forEach((freq, i) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + i * 0.08);
        gain.gain.setValueAtTime(0.15, now + i * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.45);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now + i * 0.08);
        osc.stop(now + i * 0.08 + 0.46);
      });
    }

    playGameOver() {
      if (this.muted || !this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(196, now);
      osc.frequency.exponentialRampToValueAtTime(70, now + 0.65);
      gain.gain.setValueAtTime(0.16, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.7);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.72);
    }
  }

  const audio = new AudioEngine();

  // --- Game State ---
  let state = 'menu'; // 'menu' | 'chapters' | 'dialogue' | 'briefing' | 'playing' | 'paused' | 'complete' | 'gameover' | 'victory'
  let levelIndex = 0;
  let score = 0;
  let levelStartScore = 0;
  let sealsCollected = 0;
  let levelSeals = 0;
  let bestScore = parseInt(localStorage.getItem(BEST_SCORE_KEY) || '0', 10) || 0;

  let dialogueIdx = 0;
  let dialogueLines = [];
  let progress = loadProgress();

  let distance = 0;
  let timeLeft = LEVELS[0].timeLimit;
  let pressure = 0; // 0..100
  let lane = 1; // 0, 1, 2
  let laneYPos = 1; // smoothed float
  let playerBpm = 108;
  let speed = 120;
  let inGoldBand = false;
  let streak = 0;

  let pendulumPhase = 0;
  let lastBeatDir = 1;
  let beatAccent = true;

  let shakeTimer = 0;
  let levelBannerTimer = 0;
  let surgeTimer = 0;

  let items = []; // { type: 'blot'|'drop'|'seal', lane, x, radius, seed }
  let particles = []; // { x, y, vx, vy, life, maxLife, color, size }
  let trail = []; // { x, y, gold, age }

  let blotTimer = 1.2;
  let dropTimer = 0.8;
  let sealTimer = 3.5;

  let width = 0;
  let height = 0;
  let dpr = 1;
  let lastFrameTime = 0;

  const keys = {
    left: false,
    right: false,
  };

  // --- Layout Helpers ---
  function getLayout() {
    const topPad = Math.max(92, height * 0.17);
    const bottomPad = Math.max(96, height * 0.19);
    const trackH = height - topPad - bottomPad;
    const laneH = trackH / 3;
    const playerX = Math.max(130, Math.min(250, width * 0.24));
    return { topPad, bottomPad, trackH, laneH, playerX };
  }

  function laneCenterY(laneIdx, layout) {
    return layout.topPad + layout.laneH * (laneIdx + 0.5);
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  // --- Progress Persistence ---
  function loadProgress() {
    try {
      const raw = localStorage.getItem(PROGRESS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.stars)) {
          return {
            unlocked: Math.max(1, Math.min(LEVELS.length, parsed.unlocked || 1)),
            stars: LEVELS.map((_, i) => parsed.stars[i] || 0),
          };
        }
      }
    } catch (_) {
      // Ignore malformed storage
    }
    return { unlocked: 1, stars: LEVELS.map(() => 0) };
  }

  function saveProgress() {
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
    } catch (_) {
      // Ignore quota errors
    }
  }

  function renderChapterSelect() {
    chapterListEl.innerHTML = '';
    LEVELS.forEach((lvl, idx) => {
      const unlocked = idx < progress.unlocked;
      const earned = progress.stars[idx] || 0;
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'chapter-card';
      card.disabled = !unlocked;

      const starsHtml = [0, 1, 2]
        .map((s) => `<span class="${s < earned ? 'earned' : ''}">★</span>`)
        .join('');

      card.innerHTML = `
        <div class="chapter-card-top">
          <span>Ch. ${idx + 1}</span>
          <span>${unlocked ? lvl.seal : 'Locked'}</span>
        </div>
        <div class="chapter-card-title">${lvl.name}</div>
        <div class="chapter-stars">${starsHtml}</div>
      `;

      if (unlocked) {
        card.addEventListener('click', () => {
          audio.ensureContext();
          startChapterStory(idx);
        });
      }
      chapterListEl.appendChild(card);
    });
  }

  function openChapters() {
    state = 'chapters';
    renderChapterSelect();
    showOverlay('chapters');
  }

  // --- Visual Novel Dialogue Engine ---
  function renderDialogueLine() {
    const line = dialogueLines[dialogueIdx];
    if (!line) {
      openBriefing(levelIndex);
      return;
    }
    const lvl = LEVELS[levelIndex];
    const meta = CHARACTERS[line.speaker] || { glyph: '拍', cls: 'speaker-tick' };
    vnChapterTag.textContent = `Ch. ${levelIndex + 1} · ${lvl.name}`;
    vnSpeaker.textContent = line.speaker;
    vnText.textContent = line.text;
    vnPortraitChar.textContent = meta.glyph;
    vnSpeakerBadge.className = `vn-portrait ${meta.cls}`;
  }

  function openDialogue(idx) {
    levelIndex = idx;
    dialogueLines = LEVELS[idx].dialogue || [];
    dialogueIdx = 0;
    state = 'dialogue';
    renderDialogueLine();
    showOverlay('dialogue');
  }

  function advanceDialogue() {
    if (state !== 'dialogue') return;
    audio.ensureContext();
    audio.playTick(true, dialogueIdx % 2 === 0);
    dialogueIdx += 1;
    if (dialogueIdx >= dialogueLines.length) {
      openBriefing(levelIndex);
    } else {
      renderDialogueLine();
    }
  }

  function skipDialogue() {
    if (state !== 'dialogue') return;
    audio.ensureContext();
    openBriefing(levelIndex);
  }

  function openBriefing(idx) {
    levelIndex = idx;
    const lvl = LEVELS[idx];
    briefingSeal.textContent = lvl.seal;
    briefingChapterNum.textContent = `Chapter ${idx + 1} of ${LEVELS.length}`;
    briefingTitle.textContent = lvl.name;
    briefingSummary.textContent = lvl.summary;
    briefingBpms.textContent = lvl.laneTargets.join(' / ');
    briefingTime.textContent = `${lvl.timeLimit}s`;
    briefingDist.textContent = String(lvl.distance);
    state = 'briefing';
    showOverlay('briefing');
  }

  function startChapterStory(idx) {
    openDialogue(idx);
  }

  function launchChapter(idx) {
    audio.ensureContext();
    startLevel(idx);
    state = 'playing';
    lastFrameTime = performance.now();
    showOverlay('playing');
    updateHud();
  }

  // --- UI Helpers ---
  function updateBestScore() {
    if (score > bestScore) {
      bestScore = Math.floor(score);
      localStorage.setItem(BEST_SCORE_KEY, String(bestScore));
    }
    menuBest.textContent = `Best Score: ${bestScore}`;
  }

  function showOverlay(name) {
    overlayMenu.classList.toggle('hidden', name !== 'menu');
    overlayChapters.classList.toggle('hidden', name !== 'chapters');
    overlayDialogue.classList.toggle('hidden', name !== 'dialogue');
    overlayBriefing.classList.toggle('hidden', name !== 'briefing');
    overlayComplete.classList.toggle('hidden', name !== 'complete');
    overlayPause.classList.toggle('hidden', name !== 'pause');
    overlayGameOver.classList.toggle('hidden', name !== 'gameover');
    overlayVictory.classList.toggle('hidden', name !== 'victory');
    hud.classList.toggle('hidden', name !== 'playing' && name !== 'paused');
    const isPlaying = name === 'playing';
    touchControls.classList.toggle('hidden', !isPlaying);
  }

  function updateHud() {
    const lvl = LEVELS[levelIndex];
    hudLevel.textContent = `${levelIndex + 1} / ${LEVELS.length}`;
    hudScore.textContent = String(Math.floor(score));
    hudTime.textContent = `${Math.max(0, timeLeft).toFixed(1)}s`;
    const pct = Math.min(100, (distance / lvl.distance) * 100);
    hudProgressFill.style.width = `${pct.toFixed(1)}%`;
    hudPressureFill.style.width = `${Math.min(100, Math.max(0, pressure)).toFixed(1)}%`;
  }

  // --- Game Flow ---
  function startLevel(idx) {
    levelIndex = idx;
    const lvl = LEVELS[idx];
    distance = 0;
    timeLeft = lvl.timeLimit;
    pressure = 0;
    levelSeals = 0;
    levelStartScore = score;
    lane = 1;
    laneYPos = 1;
    playerBpm = lvl.laneTargets[1];
    speed = lvl.baseSpeed;
    items = [];
    particles = [];
    trail = [];
    blotTimer = lvl.blotInterval * 0.9;
    dropTimer = lvl.dropInterval * 0.6;
    sealTimer = lvl.sealInterval * 0.7;
    levelBannerTimer = 1.6;
    surgeTimer = 0;
  }

  function startNewGame() {
    audio.ensureContext();
    score = 0;
    sealsCollected = 0;
    pressure = 0;
    streak = 0;
    startChapterStory(0);
  }

  function triggerLevelComplete() {
    const lvl = LEVELS[levelIndex];
    state = 'complete';
    keys.left = false;
    keys.right = false;
    audio.playLevelClear();

    const timeRatio = timeLeft / lvl.timeLimit;
    let earnedStars = 1;
    if (timeRatio >= 0.14 || levelSeals >= 1) earnedStars = 2;
    if (timeRatio >= 0.25 && pressure < 55) earnedStars = 3;

    progress.stars[levelIndex] = Math.max(progress.stars[levelIndex] || 0, earnedStars);
    if (levelIndex + 1 < LEVELS.length) {
      progress.unlocked = Math.max(progress.unlocked, levelIndex + 2);
    }
    saveProgress();
    updateBestScore();

    completeTitle.textContent = `${lvl.name} Complete`;
    const starEls = completeStars.querySelectorAll('.star');
    starEls.forEach((el, i) => el.classList.toggle('earned', i < earnedStars));
    completeNote.textContent =
      earnedStars === 3
        ? 'Masterful cadence! Every stroke sang in the gold band.'
        : earnedStars === 2
          ? 'Graceful scroll! Keep pressure lower for all three stars.'
          : 'Scroll finished. Replay to earn more stars.';
    lcScore.textContent = String(Math.floor(score - levelStartScore));
    lcTime.textContent = `${Math.max(0, timeLeft).toFixed(1)}s`;
    lcSeals.textContent = String(levelSeals);
    btnLcNext.textContent = levelIndex + 1 < LEVELS.length ? 'Next Chapter' : 'Finish Story';
    showOverlay('complete');
  }

  function pauseGame() {
    if (state !== 'playing') return;
    state = 'paused';
    keys.left = false;
    keys.right = false;
    showOverlay('pause');
  }

  function resumeGame() {
    if (state !== 'paused') return;
    state = 'playing';
    lastFrameTime = performance.now();
    showOverlay('playing');
  }

  function triggerGameOver(reason) {
    state = 'gameover';
    keys.left = false;
    keys.right = false;
    audio.playGameOver();
    updateBestScore();
    goReason.textContent = reason;
    goScore.textContent = String(Math.floor(score));
    goLevel.textContent = String(levelIndex + 1);
    goBest.textContent = String(bestScore);
    showOverlay('gameover');
  }

  function triggerVictory() {
    state = 'victory';
    keys.left = false;
    keys.right = false;
    audio.playLevelClear();
    score += Math.floor(timeLeft * 25);
    updateBestScore();
    vicScore.textContent = String(Math.floor(score));
    vicSeals.textContent = String(sealsCollected);
    vicBest.textContent = String(bestScore);
    showOverlay('victory');
  }

  function switchLane(delta) {
    if (state !== 'playing') return;
    const next = Math.max(0, Math.min(2, lane + delta));
    if (next !== lane) {
      lane = next;
      audio.playSwitch();
      const layout = getLayout();
      spawnParticles(layout.playerX, laneCenterY(lane, layout), '#d4a238', 6, 90);
    }
  }

  function spawnParticles(x, y, color, count, maxSpeed) {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const spd = 25 + Math.random() * maxSpeed;
      particles.push({
        x,
        y,
        vx: Math.cos(angle) * spd,
        vy: Math.sin(angle) * spd,
        life: 0.35 + Math.random() * 0.35,
        maxLife: 0.7,
        color,
        size: 2.5 + Math.random() * 4,
      });
    }
  }

  // --- Update Loop ---
  function update(dt) {
    if (state !== 'playing') return;

    const lvl = LEVELS[levelIndex];
    const layout = getLayout();

    // Timers
    timeLeft -= dt;
    if (timeLeft <= 0) {
      timeLeft = 0;
      updateHud();
      triggerGameOver('Time ran out before reaching the end of the scroll.');
      return;
    }

    if (levelBannerTimer > 0) levelBannerTimer -= dt;
    if (shakeTimer > 0) shakeTimer -= dt;
    if (surgeTimer > 0) surgeTimer -= dt;

    // Slide pendulum weight with Left/Right keys
    const bpmRate = 78;
    if (keys.left) playerBpm -= bpmRate * dt;
    if (keys.right) playerBpm += bpmRate * dt;
    playerBpm = Math.max(MIN_BPM, Math.min(MAX_BPM, playerBpm));

    // Smooth lane transition
    laneYPos += (lane - laneYPos) * Math.min(1, dt * 15);

    // Check gold band tempo match
    const targetBpm = lvl.laneTargets[lane];
    const diff = Math.abs(playerBpm - targetBpm);
    inGoldBand = diff <= lvl.tolerance;

    if (inGoldBand) {
      const targetSpeed = lvl.baseSpeed * (surgeTimer > 0 ? 1.65 : 1.38);
      speed += (targetSpeed - speed) * Math.min(1, dt * 4);
      pressure = Math.max(0, pressure - 14 * dt);
      streak += dt;
      score += (18 + Math.min(20, streak * 3)) * dt;
    } else {
      const targetSpeed = lvl.baseSpeed * 0.62;
      speed += (targetSpeed - speed) * Math.min(1, dt * 3.5);
      const missFactor = Math.min(1.6, diff / 25);
      pressure = Math.min(100, pressure + (9.5 + missFactor * 8) * dt);
      streak = 0;
    }

    if (pressure >= 100) {
      updateHud();
      triggerGameOver('Inkwell pressure burst from missing the tempo.');
      return;
    }

    // Move along scroll
    distance += speed * dt;
    if (distance >= lvl.distance) {
      score += Math.floor(timeLeft * 10 + 150);
      triggerLevelComplete();
      return;
    }

    // Pendulum swing synced to playerBpm
    const beatsPerSec = playerBpm / 60;
    pendulumPhase += beatsPerSec * Math.PI * dt;
    const sinVal = Math.sin(pendulumPhase);
    const dir = sinVal >= 0 ? 1 : -1;
    if (dir !== lastBeatDir) {
      lastBeatDir = dir;
      beatAccent = !beatAccent;
      audio.playTick(inGoldBand, beatAccent);
    }

    // Trail
    const py = laneCenterY(laneYPos, layout);
    trail.push({ x: layout.playerX - 18, y: py, gold: inGoldBand, age: 0 });
    for (let i = trail.length - 1; i >= 0; i--) {
      trail[i].x -= speed * dt;
      trail[i].age += dt;
      if (trail[i].age > 0.7 || trail[i].x < -40) trail.splice(i, 1);
    }

    // Spawn entities
    blotTimer -= dt;
    if (blotTimer <= 0) {
      blotTimer = lvl.blotInterval * (0.75 + Math.random() * 0.5);
      const blotLane = Math.floor(Math.random() * 3);
      items.push({
        type: 'blot',
        lane: blotLane,
        x: width + 50,
        radius: 22,
        seed: Math.random() * 100,
      });
    }

    dropTimer -= dt;
    if (dropTimer <= 0) {
      dropTimer = lvl.dropInterval * (0.75 + Math.random() * 0.5);
      items.push({
        type: 'drop',
        lane: Math.floor(Math.random() * 3),
        x: width + 40,
        radius: 13,
        seed: Math.random() * 100,
      });
    }

    sealTimer -= dt;
    if (sealTimer <= 0) {
      sealTimer = lvl.sealInterval * (0.8 + Math.random() * 0.45);
      items.push({
        type: 'seal',
        lane: Math.floor(Math.random() * 3),
        x: width + 45,
        radius: 18,
        seed: Math.random() * 100,
      });
    }

    // Move & collide items
    for (let i = items.length - 1; i >= 0; i--) {
      const it = items[i];
      it.x -= speed * dt;
      const iy = laneCenterY(it.lane, layout);
      const dx = it.x - layout.playerX;
      const dy = iy - py;
      const hitDist = it.radius + 20;

      if (dx * dx + dy * dy <= hitDist * hitDist) {
        if (it.type === 'blot') {
          pressure = Math.min(100, pressure + 20);
          speed = Math.max(40, speed * 0.55);
          streak = 0;
          shakeTimer = 0.22;
          audio.playBlot();
          spawnParticles(it.x, iy, '#1e1915', 14, 150);
        } else if (it.type === 'drop') {
          score += 50;
          pressure = Math.max(0, pressure - 7);
          audio.playDrop();
          spawnParticles(it.x, iy, '#2d3b55', 10, 110);
        } else if (it.type === 'seal') {
          score += 180;
          sealsCollected += 1;
          levelSeals += 1;
          pressure = Math.max(0, pressure - 18);
          surgeTimer = 1.6;
          audio.playSeal();
          spawnParticles(it.x, iy, '#c43c2b', 16, 170);
        }
        items.splice(i, 1);
        continue;
      }

      if (it.x < -80) items.splice(i, 1);
    }

    // Particles
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= dt;
      if (p.life <= 0) particles.splice(i, 1);
    }

    updateHud();
  }

  // --- Render Loop ---
  function render() {
    const layout = getLayout();
    const lvl = LEVELS[levelIndex];

    ctx.save();
    if (shakeTimer > 0) {
      const mag = shakeTimer * 24;
      ctx.translate((Math.random() - 0.5) * mag, (Math.random() - 0.5) * mag);
    }

    // Warm parchment background
    const bgGrad = ctx.createRadialGradient(
      width * 0.5,
      height * 0.4,
      40,
      width * 0.5,
      height * 0.5,
      Math.max(width, height) * 0.75
    );
    bgGrad.addColorStop(0, '#fcf6e8');
    bgGrad.addColorStop(0.65, '#f2e6cf');
    bgGrad.addColorStop(1, '#e0cfa9');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    // Subtle paper fiber lines
    ctx.strokeStyle = 'rgba(130, 108, 76, 0.06)';
    ctx.lineWidth = 1;
    for (let y = 18; y < height; y += 22) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Draw 3 Calligraphy Lanes
    for (let i = 0; i < 3; i++) {
      const yTop = layout.topPad + i * layout.laneH;
      const yMid = yTop + layout.laneH * 0.5;
      const isActive = i === lane;

      // Lane band tint
      ctx.fillStyle = isActive
        ? inGoldBand
          ? 'rgba(244, 210, 117, 0.22)'
          : 'rgba(30, 25, 21, 0.05)'
        : 'rgba(255, 250, 240, 0.22)';
      ctx.fillRect(0, yTop + 4, width, layout.laneH - 8);

      // Horizontal ruled borders
      ctx.strokeStyle = isActive ? 'rgba(30, 25, 21, 0.35)' : 'rgba(30, 25, 21, 0.16)';
      ctx.lineWidth = isActive ? 2 : 1;
      ctx.beginPath();
      ctx.moveTo(0, yTop + 4);
      ctx.lineTo(width, yTop + 4);
      ctx.moveTo(0, yTop + layout.laneH - 4);
      ctx.lineTo(width, yTop + layout.laneH - 4);
      ctx.stroke();

      // Scrolling rhythm tick marks
      const spacing = Math.max(70, (220 * 90) / lvl.laneTargets[i]);
      const offset = distance % spacing;
      ctx.strokeStyle = isActive ? 'rgba(196, 60, 43, 0.22)' : 'rgba(30, 25, 21, 0.09)';
      ctx.lineWidth = 1.5;
      for (let x = width - offset; x > -spacing; x -= spacing) {
        ctx.beginPath();
        ctx.moveTo(x, yTop + 14);
        ctx.lineTo(x, yTop + layout.laneH - 14);
        ctx.stroke();
      }

      // Target BPM badge on left edge of each lane
      const badgeX = 16;
      const badgeY = yMid - 18;
      ctx.fillStyle = isActive ? (inGoldBand ? '#d4a238' : '#1e1915') : 'rgba(255, 250, 240, 0.85)';
      ctx.strokeStyle = 'rgba(30, 25, 21, 0.3)';
      ctx.lineWidth = 1.5;
      roundRect(ctx, badgeX, badgeY, 68, 36, 7);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isActive ? '#fff8eb' : '#1e1915';
      ctx.font = 'bold 14px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`${lvl.laneTargets[i]}`, badgeX + 34, yMid - 3);
      ctx.font = '9px Georgia, serif';
      ctx.fillStyle = isActive ? 'rgba(255,248,235,0.85)' : '#5c5045';
      ctx.fillText('BPM', badgeX + 34, yMid + 10);
    }

    // End-of-scroll vermilion gate preview when near finish
    const remaining = lvl.distance - distance;
    if (remaining < width * 0.9) {
      const gateX = layout.playerX + remaining;
      ctx.fillStyle = 'rgba(196, 60, 43, 0.16)';
      ctx.fillRect(gateX - 10, layout.topPad, 20, layout.trackH);
      ctx.strokeStyle = '#c43c2b';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(gateX, layout.topPad);
      ctx.lineTo(gateX, layout.topPad + layout.trackH);
      ctx.stroke();
    }

    // Trail
    if (trail.length > 1) {
      for (let i = 1; i < trail.length; i++) {
        const a = trail[i - 1];
        const b = trail[i];
        const alpha = Math.max(0, 1 - b.age / 0.7);
        ctx.strokeStyle = b.gold
          ? `rgba(212, 162, 56, ${alpha * 0.65})`
          : `rgba(30, 25, 21, ${alpha * 0.35})`;
        ctx.lineWidth = b.gold ? 8 * alpha : 4 * alpha;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
    }

    // Items (Blots, Drops, Seals)
    for (const it of items) {
      const iy = laneCenterY(it.lane, layout);
      if (it.type === 'blot') {
        drawBlot(it.x, iy, it.radius, it.seed);
      } else if (it.type === 'drop') {
        drawInkDrop(it.x, iy, it.radius);
      } else if (it.type === 'seal') {
        drawWaxSeal(it.x, iy, it.radius);
      }
    }

    // Player Metronome Rig + Pendulum + Gold Band Tempo Gauge
    const py = laneCenterY(laneYPos, layout);
    drawPlayerRig(layout.playerX, py, lvl.laneTargets[lane], lvl.tolerance);

    // Particles
    for (const p of particles) {
      const alpha = Math.max(0, p.life / p.maxLife);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // Level banner
    if (levelBannerTimer > 0 && state === 'playing') {
      const alpha = Math.min(1, levelBannerTimer);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = '#1e1915';
      ctx.font = 'bold 28px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(lvl.name, width * 0.5, layout.topPad * 0.62);
      ctx.restore();
    }

    ctx.restore();
  }

  function drawBlot(x, y, r, seed) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = '#1e1915';
    ctx.beginPath();
    const lobes = 9;
    for (let i = 0; i <= lobes; i++) {
      const a = (i / lobes) * Math.PI * 2;
      const wobble = 0.78 + 0.34 * Math.sin(a * 3 + seed);
      const px = Math.cos(a) * r * wobble;
      const py = Math.sin(a) * r * wobble;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();

    // Small splatter satellites
    ctx.beginPath();
    ctx.arc(r * 0.9, -r * 0.6, r * 0.22, 0, Math.PI * 2);
    ctx.arc(-r * 0.85, r * 0.55, r * 0.18, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawInkDrop(x, y, r) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = '#243554';
    ctx.strokeStyle = '#0f1829';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, -r * 1.15);
    ctx.bezierCurveTo(r * 1.1, -r * 0.1, r * 1.0, r * 1.05, 0, r * 1.05);
    ctx.bezierCurveTo(-r * 1.0, r * 1.05, -r * 1.1, -r * 0.1, 0, -r * 1.15);
    ctx.fill();
    ctx.stroke();

    // Highlight
    ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
    ctx.beginPath();
    ctx.ellipse(-r * 0.32, r * 0.2, r * 0.18, r * 0.32, -0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawWaxSeal(x, y, r) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = '#c43c2b';
    ctx.strokeStyle = '#7c1f14';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = '#f4d275';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.72, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = '#fff5e0';
    ctx.font = 'bold 14px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('印', 0, 1);
    ctx.restore();
  }

  function drawPlayerRig(x, y, targetBpm, tolerance) {
    ctx.save();
    ctx.translate(x, y);

    // Glow when locked in gold band
    if (inGoldBand) {
      const glow = ctx.createRadialGradient(0, 0, 10, 0, 0, 56);
      glow.addColorStop(0, 'rgba(244, 210, 117, 0.65)');
      glow.addColorStop(1, 'rgba(244, 210, 117, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(0, 0, 56, 0, Math.PI * 2);
      ctx.fill();
    }

    // Wooden metronome carriage body
    ctx.fillStyle = '#5a3b24';
    ctx.strokeStyle = '#1e1915';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-22, 22);
    ctx.lineTo(-12, -26);
    ctx.lineTo(12, -26);
    ctx.lineTo(22, 22);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Brass inner plate
    ctx.fillStyle = inGoldBand ? '#f4d275' : '#e5d4b1';
    ctx.fillRect(-10, -18, 20, 34);

    // Swinging pendulum arm
    const angle = Math.sin(pendulumPhase) * 0.58;
    const armLen = 38;
    const bobRatio = (playerBpm - MIN_BPM) / (MAX_BPM - MIN_BPM);
    const bobDist = armLen - bobRatio * 22;

    ctx.save();
    ctx.translate(0, 16);
    ctx.rotate(angle);
    ctx.strokeStyle = '#1e1915';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -armLen);
    ctx.stroke();

    // Brass sliding pendulum weight
    ctx.fillStyle = inGoldBand ? '#c43c2b' : '#d4a238';
    ctx.strokeStyle = '#1e1915';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-7, -bobDist);
    ctx.lineTo(7, -bobDist);
    ctx.lineTo(5, -bobDist + 9);
    ctx.lineTo(-5, -bobDist + 9);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // --- Gold Band Tempo Slider Gauge beneath the rig ---
    const gaugeW = 112;
    const gaugeH = 11;
    const gx = -gaugeW / 2;
    const gy = 30;

    ctx.fillStyle = 'rgba(30, 25, 21, 0.8)';
    roundRect(ctx, gx, gy, gaugeW, gaugeH, 5);
    ctx.fill();

    // Gold band showing target BPM window
    const norm = (bpm) => Math.max(0, Math.min(1, (bpm - MIN_BPM) / (MAX_BPM - MIN_BPM)));
    const bandLeft = gx + norm(targetBpm - tolerance) * gaugeW;
    const bandRight = gx + norm(targetBpm + tolerance) * gaugeW;
    ctx.fillStyle = inGoldBand ? '#f4d275' : '#d4a238';
    roundRect(ctx, bandLeft, gy + 1, Math.max(6, bandRight - bandLeft), gaugeH - 2, 3);
    ctx.fill();

    // Player marker pin
    const markerX = gx + norm(playerBpm) * gaugeW;
    ctx.fillStyle = inGoldBand ? '#fff8eb' : '#c43c2b';
    ctx.strokeStyle = '#1e1915';
    ctx.lineWidth = 1.5;
    ctx.fillRect(markerX - 3, gy - 3, 6, gaugeH + 6);
    ctx.strokeRect(markerX - 3, gy - 3, 6, gaugeH + 6);

    ctx.restore();
  }

  function roundRect(context, x, y, w, h, r) {
    context.beginPath();
    context.moveTo(x + r, y);
    context.arcTo(x + w, y, x + w, y + h, r);
    context.arcTo(x + w, y + h, x, y + h, r);
    context.arcTo(x, y + h, x, y, r);
    context.arcTo(x, y, x + w, y, r);
    context.closePath();
  }

  // --- Main Loop ---
  function loop(now) {
    if (!lastFrameTime) lastFrameTime = now;
    const dt = Math.min(0.05, Math.max(0, (now - lastFrameTime) / 1000));
    lastFrameTime = now;

    update(dt);
    render();
    requestAnimationFrame(loop);
  }

  // --- Events ---
  window.addEventListener('resize', resize);

  window.addEventListener('keydown', (e) => {
    const key = e.key;
    if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', ' '].includes(key)) {
      e.preventDefault();
    }

    if (key === 'm' || key === 'M') {
      const muted = audio.toggleMute();
      btnMute.classList.toggle('muted', muted);
      muteIcon.textContent = muted ? '♪' : '♪';
      return;
    }

    if (key === 'p' || key === 'P' || key === 'Escape') {
      if (state === 'playing') pauseGame();
      else if (state === 'paused') resumeGame();
      return;
    }

    if (state === 'dialogue') {
      if (key === 'Enter' || key === ' ') {
        advanceDialogue();
      } else if (key === 's' || key === 'S') {
        skipDialogue();
      }
      return;
    }

    if (state === 'briefing' && (key === 'Enter' || key === ' ')) {
      launchChapter(levelIndex);
      return;
    }

    if (state === 'complete' && (key === 'Enter' || key === ' ')) {
      if (levelIndex + 1 < LEVELS.length) startChapterStory(levelIndex + 1);
      else triggerVictory();
      return;
    }

    if (state === 'menu' && (key === 'Enter' || key === ' ')) {
      startNewGame();
      return;
    }

    if ((state === 'gameover' || state === 'victory') && (key === 'Enter' || key === ' ')) {
      launchChapter(levelIndex);
      return;
    }

    if (key === 'ArrowLeft' || key === 'a' || key === 'A') keys.left = true;
    if (key === 'ArrowRight' || key === 'd' || key === 'D') keys.right = true;
    if (key === 'ArrowUp' || key === 'w' || key === 'W') switchLane(-1);
    if (key === 'ArrowDown' || key === 's' || key === 'S') switchLane(1);
  });

  window.addEventListener('keyup', (e) => {
    const key = e.key;
    if (key === 'ArrowLeft' || key === 'a' || key === 'A') keys.left = false;
    if (key === 'ArrowRight' || key === 'd' || key === 'D') keys.right = false;
  });

  // Buttons
  document.getElementById('btn-start').addEventListener('click', startNewGame);
  document.getElementById('btn-chapters').addEventListener('click', openChapters);
  document.getElementById('btn-chapters-back').addEventListener('click', () => {
    state = 'menu';
    showOverlay('menu');
  });

  // Dialogue clicks & buttons
  overlayDialogue.addEventListener('click', (e) => {
    if (e.target.closest('button')) return;
    advanceDialogue();
  });
  document.getElementById('btn-vn-next').addEventListener('click', advanceDialogue);
  document.getElementById('btn-vn-skip').addEventListener('click', skipDialogue);

  // Briefing buttons
  document.getElementById('btn-briefing-start').addEventListener('click', () => {
    launchChapter(levelIndex);
  });
  document.getElementById('btn-briefing-chapters').addEventListener('click', openChapters);

  // Level Complete buttons
  btnLcNext.addEventListener('click', () => {
    if (levelIndex + 1 < LEVELS.length) {
      startChapterStory(levelIndex + 1);
    } else {
      triggerVictory();
    }
  });
  document.getElementById('btn-lc-retry').addEventListener('click', () => {
    launchChapter(levelIndex);
  });
  document.getElementById('btn-lc-chapters').addEventListener('click', openChapters);

  document.getElementById('btn-resume').addEventListener('click', resumeGame);
  document.getElementById('btn-pause-restart').addEventListener('click', () => {
    launchChapter(levelIndex);
  });
  document.getElementById('btn-pause-menu').addEventListener('click', () => {
    state = 'menu';
    showOverlay('menu');
  });
  document.getElementById('btn-retry').addEventListener('click', () => {
    launchChapter(levelIndex);
  });
  document.getElementById('btn-go-menu').addEventListener('click', () => {
    state = 'menu';
    showOverlay('menu');
  });
  document.getElementById('btn-play-again').addEventListener('click', startNewGame);
  document.getElementById('btn-vic-menu').addEventListener('click', () => {
    state = 'menu';
    showOverlay('menu');
  });

  btnPause.addEventListener('click', () => {
    if (state === 'playing') pauseGame();
    else if (state === 'paused') resumeGame();
  });

  btnMute.addEventListener('click', () => {
    audio.ensureContext();
    const muted = audio.toggleMute();
    btnMute.classList.toggle('muted', muted);
  });

  // Touch Controls
  function bindHoldButton(id, prop) {
    const el = document.getElementById(id);
    const down = (e) => {
      e.preventDefault();
      audio.ensureContext();
      keys[prop] = true;
      el.classList.add('active');
    };
    const up = (e) => {
      e.preventDefault();
      keys[prop] = false;
      el.classList.remove('active');
    };
    el.addEventListener('pointerdown', down);
    el.addEventListener('pointerup', up);
    el.addEventListener('pointerleave', up);
    el.addEventListener('pointercancel', up);
  }

  bindHoldButton('touch-left', 'left');
  bindHoldButton('touch-right', 'right');

  document.getElementById('touch-up').addEventListener('pointerdown', (e) => {
    e.preventDefault();
    audio.ensureContext();
    switchLane(-1);
  });
  document.getElementById('touch-down').addEventListener('pointerdown', (e) => {
    e.preventDefault();
    audio.ensureContext();
    switchLane(1);
  });

  // --- Init ---
  resize();
  updateBestScore();
  showOverlay('menu');
  requestAnimationFrame(loop);
})();
