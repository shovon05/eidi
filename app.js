'use strict';

/* =========================================
   EID SALAMI SPINNER - DATA & CONSTANTS
========================================= */

/**
 * Wheel slice labels in Bangla (`bn`) and English (`en`).
 * Index 3 (`DOA_INDEX`) is the guaranteed final destination.
 */
const SEGMENTS = {
  bn: ['৳১০০', '৳৫০০', '৳১০০০', 'দোয়া', '৳৫০', '৳২০'],
  en: ['৳100', '৳500', '৳1000', 'DOA', '৳50', '৳20'],
};

/**
 * Jewel-toned emerald & antique-gold slice palette `[outerEdge, innerGlow]`.
 */
const COLORS = [
  ['#0f5a3c', '#1e8a5d'],
  ['#7a570c', '#c89b24'],
  ['#0c4b32', '#17754e'],
  ['#063624', '#126b49'], // Special royal emerald for DOA slice
  ['#6e4d09', '#b5881c'],
  ['#104231', '#1a664b'],
];

const DOA_INDEX = 3;
const SEG_COUNT = SEGMENTS.bn.length;
const SEG_DEG = 360 / SEG_COUNT;

/**
 * Short Arabic Eid blessings displayed inside the result card.
 */
const ARABIC_BLESSINGS = [
  'اللَّهُمَّ بَارِكْ',
  'تَقَبَّلَ اللَّهُ مِنَّا وَمِنْكُمْ',
  'عِيدٌ مُبَارَكٌ',
  'بَارَكَ اللَّهُ فِيكُمْ',
];

/**
 * Localized UI copy and Doa messages.
 */
const TEXTS = {
  bn: {
    pageTitle: 'Eid Salami Spinner ✨ | ঈদ সালামি স্পিনার',
    badge: 'Eid Salami Spinner',
    title: 'ঈদ মোবারক!',
    subtitle: 'আপনার জন্য রইল ভালোবাসা ও দোয়া ✨',
    input: 'আপনার নাম লিখুন 🌙',
    placeholder: 'নাম দিন এখানে...',
    emptyNameError: 'দয়া করে আগে আপনার নাম লিখুন 🌙',
    spin: 'চাকা ঘোরান',
    spinning: 'ঘুরছে...',
    spinHint: 'আপনার ভাগ্যে কী আছে? ✨',
    soundOn: 'সাউন্ড',
    soundOff: 'মিউট',
    langButton: 'English',
    modal: 'আপনার সালামি!',
    doaLabel: 'দোয়া 🌙',
    share: 'শেয়ার করুন',
    ameen: 'আমীন 🤲',
    footer: 'Made with 🤍 by',
    modalPrefix: 'প্রিয়',
    modalSuffix: '— আপনার জন্য রইল...',
    copiedToast: 'দোয়াটি কপি করা হয়েছে! ✨',
    copyFailedToast: 'কপি করা যায়নি — স্ক্রিনশট নিন 📸',
    shareTitle: 'ঈদ সালামি স্পিনার 🌙',
    doa: [
      'আল্লাহ আপনার জীবন সুখময় করুন। আমীন। 🤲',
      'আপনার জন্য অনেক দোয়া রইল। 🌙',
      'দোয়া তো অমূল্য — টাকায় কি সব কেনা যায়? ✨',
      'আল্লাহ আপনাকে দুনিয়া ও আখিরাতে উত্তম দান করুন। 💚',
      'একটি খাঁটি দোয়া হাজার টাকার চেয়ে দামি। 🌟',
      'আপনার জীবনে বরকত, শান্তি ও সুখ নেমে আসুক। 🌸',
      'ঈদের আনন্দ আপনার হৃদয় ভরে তুলুক। ✨',
      'আল্লাহ আপনার সকল নেক আশা পূরণ করুন। 🤍',
      'আপনার জন্য অফুরন্ত রহমত ও ভালোবাসা রইল। 🌙',
      'জীবনের প্রতিটি পথে আল্লাহ আপনার সহায় হোন। 🤲',
      'আপনার ঘর ভরে উঠুক শান্তি ও হাসিতে। 💫',
      'ঈদ হোক আপনার জীবনের নতুন সুখের শুরু। 🌟',
      'আল্লাহ আপনার গুনাহ ও কষ্টগুলো ক্ষমা করে দিন। 💚',
      'আপনার প্রতিটি দিন হোক বরকতময়। ✨',
      'দোয়ার চেয়ে সুন্দর উপহার আর কিছু নেই। 🤍',
      'আল্লাহ আপনার রিজিক ও সুখ বাড়িয়ে দিন। 🌸',
      'আপনার জীবনে নেমে আসুক চাঁদের মতো প্রশান্তি। 🌙',
      'হাসি, সুখ আর শান্তিতে কাটুক আপনার দিনগুলো। 💫',
      'আল্লাহ আপনাকে সর্বদা হেফাজতে রাখুন। 🤲',
      'আপনার হৃদয় ভরে উঠুক ঈদের আনন্দে। ✨',
      'আপনার জন্য রইল অন্তরের গভীর দোয়া। 💚',
      'আল্লাহ আপনার পরিবারকে সুখে ও সুস্থ রাখুন। 🌸',
      'প্রতিটি সকাল হোক আপনার জন্য রহমতের বার্তা। 🌙',
      'আপনার জীবনের প্রতিটি অধ্যায় সুন্দর হোক। ✨',
      'ভালোবাসা, শান্তি ও বরকতে ভরে উঠুক আপনার জীবন। 🤍',
      'আল্লাহ আপনাকে নেক পথে অটল রাখুন। 🤲',
      'আপনার মন থেকে সব কষ্ট দূর হয়ে যাক। 💫',
      'ঈদের খুশি আপনার জীবনে দীর্ঘস্থায়ী হোক। 🌟',
      'আপনার জন্য রইল চাঁদের আলোয় ভরা শুভেচ্ছা। 🌙',
      'আল্লাহ আপনার মুখে সবসময় হাসি রাখুন। 💚',
    ],
  },

  en: {
    pageTitle: 'Eid Salami Spinner ✨',
    badge: 'Eid Salami Spinner',
    title: 'Eid Mubarak!',
    subtitle: 'Sending love, blessings & duas ✨',
    input: 'Enter your name 🌙',
    placeholder: 'Type your name here...',
    emptyNameError: 'Please enter your name before spinning 🌙',
    spin: 'Spin the Wheel',
    spinning: 'Spinning...',
    spinHint: 'Let us see what Eid brings you ✨',
    soundOn: 'Sound',
    soundOff: 'Muted',
    langButton: 'বাংলা',
    modal: 'Your Salami!',
    doaLabel: 'DOA 🌙',
    share: 'Share',
    ameen: 'Ameen 🤲',
    footer: 'Made with 🤍 by',
    modalPrefix: 'Dear',
    modalSuffix: '— this doa is for you...',
    copiedToast: 'Copied to clipboard! ✨',
    copyFailedToast: 'Could not copy automatically 📸',
    shareTitle: 'Eid Salami Spinner 🌙',
    doa: [
      'May Allah fill your life with happiness and peace. 🤲',
      'Sending heartfelt duas your way. 🌙',
      'A sincere prayer is more valuable than money. ✨',
      'May Allah grant you goodness in this life and the next. 💚',
      'May your life be filled with barakah and light. 🌟',
      'May peace and mercy surround your heart always. 🌸',
      'May your home be filled with smiles and blessings. ✨',
      'Wishing you endless happiness this Eid. 🤍',
      'May Allah guide and protect you at every step. 🌙',
      'May your days shine with joy and serenity. 🤲',
      'May your future be bright with hope and success. 💫',
      'May Allah ease every hardship in your life. 🌟',
      'A beautiful dua is the greatest gift of all. 💚',
      'May your heart always stay close to peace and faith. ✨',
      'Wishing you warmth, kindness, and endless blessings. 🤍',
      'May your soul find comfort and tranquility. 🌸',
      'May Allah keep you smiling through every season. 🌙',
      'May your life overflow with mercy and barakah. 💫',
      'May your dreams be blessed with goodness and light. 🤲',
      'Wishing you a beautiful Eid full of unforgettable moments. ✨',
      'May Allah protect you and your loved ones always. 💚',
      'May happiness stay with you wherever you go. 🌟',
      'May your heart bloom with gratitude and joy. 🌸',
      'May Allah shower your life with endless rahmah. 🌙',
      'Wishing you comfort, success, and inner peace. ✨',
      'May your journey through life be filled with blessings. 🤍',
      'May every sunrise bring hope and happiness to you. 🤲',
      'May your heart stay light and your soul stay peaceful. 💫',
      'May Allah accept all your sincere prayers. 🌟',
      'Wishing you love, laughter, and beautiful memories this Eid. 💚',
    ],
  },
};

/* =========================================
   PURE LOGIC & MATH HELPERS (TESTABLE)
========================================= */

/**
 * Normalizes any angle in degrees into the half-open interval `[0, 360)`.
 * @param {number} deg
 * @returns {number}
 */
function normalizeAngle(deg) {
  return ((deg % 360) + 360) % 360;
}

/**
 * Returns the clockwise CSS rotation angle in `[0, 360)` that places the center
 * of segment `idx` directly under the top (12 o'clock) pointer.
 *
 * Segment `i` starts at `i * SEG_DEG - 90deg`, so its center is at
 * `(i + 0.5) * SEG_DEG - 90deg`. Rotating clockwise by `360 - (i + 0.5) * SEG_DEG`
 * brings that center back to `-90deg` (top).
 *
 * @param {number} idx - Zero-based segment index.
 * @param {number} [segCount=SEG_COUNT] - Total wheel segments.
 * @returns {number}
 */
function canonicalTargetAngle(idx, segCount = SEG_COUNT) {
  const segDeg = 360 / segCount;
  const raw = 360 - idx * segDeg - segDeg / 2;
  return normalizeAngle(raw);
}

/**
 * Quartic ease-out curve `1 - (1 - t)^4`.
 * Peak derivative is 4.0 (much gentler than easeOutExpo's ~6.93), preventing
 * stroboscopic wagon-wheel freezing on 60-degree segments while preserving a
 * suspenseful slow crawl at the finish.
 *
 * @param {number} t - Normalized progress in `[0, 1]`.
 * @returns {number}
 */
function easeOutQuart(t) {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  return 1 - Math.pow(1 - t, 4);
}

/**
 * Computes the next cumulative clockwise rotation angle from any `currentAngle`
 * so that the wheel always lands inside `targetIndex` (with an optional jitter
 * offset safely clamped inside the slice) after `extraSpins` full rotations.
 *
 * @param {number} currentAngle - Current wheel angle in degrees.
 * @param {object} [options]
 * @param {number} [options.targetIndex=DOA_INDEX]
 * @param {number} [options.segCount=SEG_COUNT]
 * @param {number} [options.extraSpins=4] - Full 360-degree turns to add.
 * @param {number} [options.offset=0] - Desired offset in degrees from slice center.
 * @returns {number}
 */
function computeSpinTargetAngle(
  currentAngle,
  {
    targetIndex = DOA_INDEX,
    segCount = SEG_COUNT,
    extraSpins = 4,
    offset = 0,
  } = {}
) {
  const segDeg = 360 / segCount;
  const maxSafeOffset = segDeg * 0.34;
  const clampedOffset = Math.max(-maxSafeOffset, Math.min(maxSafeOffset, offset));

  const desiredMod = normalizeAngle(canonicalTargetAngle(targetIndex, segCount) + clampedOffset);
  const currentMod = normalizeAngle(currentAngle);
  const delta = normalizeAngle(desiredMod - currentMod);

  return currentAngle + extraSpins * 360 + delta;
}

/**
 * Returns the segment index currently positioned under the top (12 o'clock)
 * pointer for a given clockwise wheel rotation `angleDeg`.
 *
 * @param {number} angleDeg
 * @param {number} [segCount=SEG_COUNT]
 * @returns {number}
 */
function getSegmentIndexAtAngle(angleDeg, segCount = SEG_COUNT) {
  const segDeg = 360 / segCount;
  return Math.floor(normalizeAngle(-angleDeg) / segDeg) % segCount;
}

/**
 * Returns a monotonically increasing boundary-crossing count so each `SEG_DEG`
 * border passing the top pointer triggers exactly one tick sound and flick.
 *
 * @param {number} angleDeg
 * @param {number} [segCount=SEG_COUNT]
 * @returns {number}
 */
function getTickBoundaryStep(angleDeg, segCount = SEG_COUNT) {
  const segDeg = 360 / segCount;
  return Math.floor(angleDeg / segDeg);
}

/**
 * Returns wheel segment labels for the specified language, falling back to `bn`.
 *
 * @param {'bn'|'en'} lang
 * @returns {string[]}
 */
function getWheelSegments(lang) {
  return SEGMENTS[lang] || SEGMENTS.bn;
}

/**
 * Picks a random Doa index without repeating `lastIndex` when multiple items exist.
 *
 * @param {number} totalCount
 * @param {number} [lastIndex=-1]
 * @param {() => number} [rng=Math.random]
 * @returns {number}
 */
function pickNonRepeatingIndex(totalCount, lastIndex = -1, rng = Math.random) {
  if (totalCount <= 1) return 0;
  let idx = Math.floor(rng() * totalCount);
  if (idx === lastIndex) {
    idx = (idx + 1 + Math.floor(rng() * (totalCount - 1))) % totalCount;
  }
  return idx;
}

/**
 * Builds a personalized share message containing the recipient's name and Dua.
 *
 * @param {object} params
 * @param {'bn'|'en'} params.lang
 * @param {string} params.name
 * @param {string} params.doaMessage
 * @returns {string}
 */
function buildShareMessage({ lang, name, doaMessage }) {
  const cleanName = (name || '').trim();
  if (lang === 'en') {
    const header = cleanName
      ? `🌙 Eid Salami Spinner — ${cleanName}'s Salami!`
      : '🌙 Eid Salami Spinner!';
    return `${header}\n\n"${doaMessage}"\n\nEid Mubarak! ✨`;
  }

  const header = cleanName
    ? `🌙 ঈদ সালামি স্পিনার — ${cleanName}-এর সালামি!`
    : '🌙 ঈদ সালামি স্পিনার!';
  return `${header}\n\n"${doaMessage}"\n\nঈদ মোবারক! ✨`;
}

/* =========================================
   APPLICATION STATE & CONTROLLER
========================================= */

const STORAGE_KEYS = {
  lang: 'eidi_lang',
  sound: 'eidi_sound',
};

const state = {
  currentLang: 'bn',
  currentAngle: 0,
  isSpinning: false,
  isModalOpen: false,
  soundEnabled: true,
  lastDoaIndex: -1,
  lastArabicIndex: -1,
  lastRecipientName: '',
  lastDoaMessage: '',
  toastTimer: null,
  pointerTimer: null,
  modalShowTimer: null,
  modalHideTimer: null,
  audioCtx: null,
};

/**
 * Safely reads from `localStorage` (avoids SecurityError in sandboxed contexts).
 * @param {string} key
 * @returns {string|null}
 */
function safeStorageGet(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

/**
 * Safely writes to `localStorage`.
 * @param {string} key
 * @param {string} value
 */
function safeStorageSet(key, value) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

/* =========================================
   WEB AUDIO SOUND ENGINE
========================================= */

/**
 * Lazily initializes or resumes the Web Audio API context.
 * @returns {AudioContext|null}
 */
function getAudioContext() {
  if (!state.soundEnabled || typeof window === 'undefined') return null;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;

  if (!state.audioCtx) {
    state.audioCtx = new AudioCtx();
  }
  if (state.audioCtx.state === 'suspended') {
    state.audioCtx.resume().catch(() => {});
  }
  return state.audioCtx;
}

/**
 * Plays a short crisp wooden/brass peg tick as a segment passes the pointer.
 * @param {number} [intensity=0.7] - Normalized speed factor in `[0.2, 1]`.
 */
function playTick(intensity = 0.7) {
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    const clamped = Math.max(0.25, Math.min(1, intensity));
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(680 + clamped * 260, now);
    osc.frequency.exponentialRampToValueAtTime(210, now + 0.032);

    gain.gain.setValueAtTime(0.08 * clamped, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.034);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.036);
  } catch {
    // Audio playback failure should never disrupt spinning
  }
}

/**
 * Plays a warm celebratory harmonic arpeggio when the Doa modal is revealed.
 */
function playChime() {
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5]; // C5 - E5 - G5 - C6

    notes.forEach((freq, idx) => {
      const start = now + idx * 0.085;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.085, start + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.55);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(start);
      osc.stop(start + 0.58);
    });
  } catch {
    // Graceful no-op
  }
}

/* =========================================
   ANIMATED STARFIELD BACKGROUND
========================================= */

function initStarsCanvas() {
  const canvas = document.getElementById('stars-canvas');
  if (!canvas || !canvas.getContext) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const prefersReducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let stars = [];
  let width = 0;
  let height = 0;

  function populateStars() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.min(95, Math.max(40, Math.floor((width * height) / 14000)));
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.4 + 0.4,
      speed: Math.random() * 0.0024 + 0.0008,
      phase: Math.random() * Math.PI * 2,
      tint: Math.random() > 0.35 ? '255, 240, 185' : '165, 243, 212',
    }));
  }

  function renderFrame(timeMs) {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < stars.length; i += 1) {
      const s = stars[i];
      const twinkle = prefersReducedMotion
        ? 0.55
        : 0.2 + 0.65 * Math.abs(Math.sin(timeMs * s.speed + s.phase));

      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${s.tint}, ${twinkle.toFixed(3)})`;
      ctx.fill();
    }

    if (!prefersReducedMotion) {
      window.requestAnimationFrame(renderFrame);
    }
  }

  populateStars();
  renderFrame(0);

  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      populateStars();
      if (prefersReducedMotion) renderFrame(0);
    }, 150);
  });
}

/* =========================================
   WHEEL RENDERER (HIGH-DPI CANVAS)
========================================= */

/**
 * Draws the segmented salami wheel onto `#wheel` with Retina scaling,
 * radial slice lighting, golden rim pegs, and centered bilingual labels.
 */
function drawWheel() {
  const canvas = document.getElementById('wheel');
  if (!canvas || !canvas.parentElement || !canvas.getContext) return;

  const size = canvas.parentElement.clientWidth || 320;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  canvas.width = Math.floor(size * dpr);
  canvas.height = Math.floor(size * dpr);

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 2;
  const seg = (Math.PI * 2) / SEG_COUNT;
  const labels = getWheelSegments(state.currentLang);

  ctx.clearRect(0, 0, size, size);

  labels.forEach((label, i) => {
    const start = i * seg - Math.PI / 2;
    const end = start + seg;
    const [edgeColor, innerColor] = COLORS[i];
    const isDoa = i === DOA_INDEX;

    // Radial gradient gives each slice depth toward the center medallion
    const grad = ctx.createRadialGradient(cx, cy, r * 0.14, cx, cy, r);
    grad.addColorStop(0, innerColor);
    grad.addColorStop(1, edgeColor);

    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, start, end);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();

    // Subtle gold accent wedge highlight on the special DOA slice
    if (isDoa) {
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, r - 4, start + 0.03, end - 0.03);
      ctx.closePath();
      ctx.strokeStyle = 'rgba(245, 200, 66, 0.55)';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();
    }

    // Crisp metallic divider between slices
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(start) * r, cy + Math.sin(start) * r);
    ctx.strokeStyle = 'rgba(245, 200, 66, 0.36)';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    // Slice label (radially aligned and vertically centered)
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(start + seg / 2);
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';

    ctx.fillStyle = isDoa ? '#ffe88d' : '#ffffff';
    ctx.font = isDoa
      ? `800 ${Math.round(size * 0.068)}px 'Noto Sans Bengali', 'Plus Jakarta Sans', sans-serif`
      : `700 ${Math.round(size * 0.058)}px 'Noto Sans Bengali', 'Plus Jakarta Sans', sans-serif`;

    ctx.shadowColor = 'rgba(0, 0, 0, 0.72)';
    ctx.shadowBlur = 5;
    ctx.shadowOffsetY = 1;

    ctx.fillText(label, r * 0.84, 0);

    if (isDoa) {
      ctx.font = `${Math.round(size * 0.048)}px serif`;
      ctx.fillStyle = 'rgba(255, 232, 141, 0.9)';
      ctx.fillText('✦', r * 0.48, 0);
    }

    ctx.restore();
  });

  // Outer rotating rim border + 12 brass pegs (6 at boundaries + 6 mid-slice)
  ctx.beginPath();
  ctx.arc(cx, cy, r - 1, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(245, 200, 66, 0.6)';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  const pegCount = SEG_COUNT * 2;
  const pegRadius = r - 7;
  for (let p = 0; p < pegCount; p += 1) {
    const angle = (p * Math.PI * 2) / pegCount - Math.PI / 2;
    const px = cx + Math.cos(angle) * pegRadius;
    const py = cy + Math.sin(angle) * pegRadius;
    const isMajor = p % 2 === 0;

    ctx.beginPath();
    ctx.arc(px, py, isMajor ? 3.2 : 2, 0, Math.PI * 2);
    ctx.fillStyle = isMajor ? '#ffe88d' : 'rgba(245, 200, 66, 0.55)';
    ctx.fill();
  }

  // Keep existing rotation angle applied after any redraw
  canvas.style.transform = `rotate(${state.currentAngle}deg)`;
}

/* =========================================
   UI UPDATES (LANGUAGE, SOUND, TOAST)
========================================= */

/**
 * Updates all UI copy, labels, and wheel text for `state.currentLang`.
 */
function updateLanguage() {
  const t = TEXTS[state.currentLang];

  document.documentElement.lang = state.currentLang;
  document.title = t.pageTitle;

  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };

  setText('badgeText', t.badge);
  setText('mainTitle', t.title);
  setText('subtitle', t.subtitle);
  setText('inputLabel', t.input);
  setText('spinBtnText', state.isSpinning ? t.spinning : t.spin);
  setText('spinHint', t.spinHint);
  setText('modalTitle', t.modal);
  setText('modalDoaText', t.doaLabel);
  setText('btnShare', t.share);
  setText('ameenBtn', t.ameen);
  setText('footerText', t.footer);
  setText('langToggle', t.langButton);

  const nameInput = document.getElementById('nameInput');
  if (nameInput) nameInput.placeholder = t.placeholder;

  const inputError = document.getElementById('inputError');
  if (inputError && inputError.textContent) {
    inputError.textContent = t.emptyNameError;
  }

  updateSoundUI();
  drawWheel();
}

function updateSoundUI() {
  const t = TEXTS[state.currentLang];
  const btn = document.getElementById('soundToggle');
  const icon = document.getElementById('soundIcon');
  const label = document.getElementById('soundText');

  if (btn) {
    btn.setAttribute('aria-pressed', String(state.soundEnabled));
    btn.classList.toggle('is-muted', !state.soundEnabled);
  }
  if (icon) icon.textContent = state.soundEnabled ? '🔊' : '🔇';
  if (label) label.textContent = state.soundEnabled ? t.soundOn : t.soundOff;
}

/**
 * Displays a short floating toast message.
 * @param {string} message
 */
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add('show');

  clearTimeout(state.toastTimer);
  state.toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2400);
}

/* =========================================
   INPUT VALIDATION & POINTER FLICK
========================================= */

function clearInputError() {
  const input = document.getElementById('nameInput');
  const errorEl = document.getElementById('inputError');
  if (input) input.classList.remove('error');
  if (errorEl) errorEl.textContent = '';
}

function shakeInput() {
  const input = document.getElementById('nameInput');
  const errorEl = document.getElementById('inputError');
  const t = TEXTS[state.currentLang];

  if (errorEl) errorEl.textContent = t.emptyNameError;
  if (!input) return;

  input.classList.remove('error');
  // Force reflow so rapid retries replay the CSS shake animation
  void input.offsetWidth;
  input.classList.add('error');
  input.focus();
}

function triggerPointerTick() {
  const pointer = document.getElementById('wheelPointer');
  if (!pointer) return;

  pointer.classList.add('tick');
  clearTimeout(state.pointerTimer);
  state.pointerTimer = setTimeout(() => {
    pointer.classList.remove('tick');
  }, 65);
}

/* =========================================
   WHEEL SPIN ORCHESTRATION
========================================= */

function spinWheel() {
  if (state.isSpinning || state.isModalOpen) return;

  const input = document.getElementById('nameInput');
  const name = input ? input.value.trim() : '';

  if (!name) {
    shakeInput();
    return;
  }

  clearInputError();
  getAudioContext();

  state.isSpinning = true;

  const wheel = document.getElementById('wheel');
  const outer = document.getElementById('wheelOuter');
  const button = document.getElementById('spinBtn');
  const spinBtnText = document.getElementById('spinBtnText');
  const t = TEXTS[state.currentLang];

  if (button) button.disabled = true;
  if (spinBtnText) spinBtnText.textContent = t.spinning;
  if (outer) outer.classList.add('is-spinning');

  const extraSpins = 4 + Math.floor(Math.random() * 2); // 4 or 5 turns (anti-strobe)
  const randomOffset = Math.random() * 20 - 10; // Safely inside ±30° DOA wedge
  const startAngle = state.currentAngle;
  const finalTarget = computeSpinTargetAngle(startAngle, {
    targetIndex: DOA_INDEX,
    segCount: SEG_COUNT,
    extraSpins,
    offset: randomOffset,
  });

  const duration = 4800 + Math.random() * 600;
  let startTime = null;
  let lastBoundaryStep = getTickBoundaryStep(startAngle, SEG_COUNT);

  const raf =
    typeof window !== 'undefined' && typeof window.requestAnimationFrame === 'function'
      ? window.requestAnimationFrame.bind(window)
      : (cb) => setTimeout(() => cb(Date.now()), 16);

  function animate(now) {
    if (startTime === null) startTime = now;

    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = easeOutQuart(progress);

    state.currentAngle = startAngle + (finalTarget - startAngle) * eased;

    if (wheel) {
      wheel.style.transform = `rotate(${state.currentAngle}deg)`;
    }

    const currentStep = getTickBoundaryStep(state.currentAngle, SEG_COUNT);
    if (currentStep !== lastBoundaryStep) {
      lastBoundaryStep = currentStep;
      const speedFactor = Math.pow(1 - progress, 2);
      playTick(0.35 + speedFactor * 0.65);
      triggerPointerTick();
    }

    if (progress < 1) {
      raf(animate);
    } else {
      state.currentAngle = finalTarget;
      if (wheel) {
        wheel.style.transform = `rotate(${state.currentAngle}deg)`;
      }

      state.isSpinning = false;
      if (outer) outer.classList.remove('is-spinning');
      if (button) button.disabled = false;
      if (spinBtnText) spinBtnText.textContent = TEXTS[state.currentLang].spin;

      showResult(name);
    }
  }

  raf(animate);
}

/* =========================================
   RESULT MODAL & CONFETTI
========================================= */

function showResult(name) {
  const t = TEXTS[state.currentLang];

  const doaIdx = pickNonRepeatingIndex(t.doa.length, state.lastDoaIndex);
  state.lastDoaIndex = doaIdx;
  const doaMessage = t.doa[doaIdx];

  const arabicIdx = pickNonRepeatingIndex(ARABIC_BLESSINGS.length, state.lastArabicIndex);
  state.lastArabicIndex = arabicIdx;
  const arabicPhrase = ARABIC_BLESSINGS[arabicIdx];

  state.lastRecipientName = name;
  state.lastDoaMessage = doaMessage;

  const modalName = document.getElementById('modalName');
  const modalMessage = document.getElementById('modalMessage');
  const modalDoaArabic = document.getElementById('modalDoaArabic');
  const modal = document.getElementById('resultModal');
  const overlay = document.getElementById('modalOverlay');

  if (modalName) modalName.textContent = `${t.modalPrefix} ${name} ${t.modalSuffix}`;
  if (modalMessage) modalMessage.textContent = doaMessage;
  if (modalDoaArabic) modalDoaArabic.textContent = arabicPhrase;

  clearTimeout(state.modalHideTimer);
  clearTimeout(state.modalShowTimer);
  state.isModalOpen = true;

  if (overlay) {
    overlay.style.display = 'block';
    overlay.setAttribute('aria-hidden', 'false');
  }
  if (modal) {
    modal.style.display = 'block';
    modal.setAttribute('aria-hidden', 'false');
  }

  state.modalShowTimer = setTimeout(() => {
    if (!state.isModalOpen) return;
    if (overlay) overlay.classList.add('show');
    if (modal) modal.classList.add('show');
    const ameenBtn = document.getElementById('ameenBtn');
    if (ameenBtn) ameenBtn.focus();
  }, 20);

  playChime();

  // Guard confetti call so offline/CDN-blocked environments never break UI state
  if (typeof window !== 'undefined' && typeof window.confetti === 'function') {
    try {
      window.confetti({
        particleCount: 85,
        spread: 74,
        origin: { y: 0.62 },
        colors: ['#f5c842', '#22d699', '#ffe88d', '#ffffff'],
      });
    } catch {
      // Ignore confetti errors
    }
  }
}

function closeModal() {
  if (!state.isModalOpen) return;

  const modal = document.getElementById('resultModal');
  const overlay = document.getElementById('modalOverlay');

  clearTimeout(state.modalShowTimer);
  state.isModalOpen = false;

  if (modal) {
    modal.classList.remove('show');
    modal.setAttribute('aria-hidden', 'true');
  }
  if (overlay) {
    overlay.classList.remove('show');
    overlay.setAttribute('aria-hidden', 'true');
  }

  clearTimeout(state.modalHideTimer);
  state.modalHideTimer = setTimeout(() => {
    if (modal) modal.style.display = 'none';
    if (overlay) overlay.style.display = 'none';
    const spinBtn = document.getElementById('spinBtn');
    if (spinBtn) spinBtn.focus();
  }, 300);
}

/* =========================================
   SHARE & CLIPBOARD
========================================= */

async function shareResult() {
  const t = TEXTS[state.currentLang];
  const text = buildShareMessage({
    lang: state.currentLang,
    name: state.lastRecipientName,
    doaMessage: state.lastDoaMessage || t.doa[0],
  });

  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      await navigator.share({
        title: t.shareTitle,
        text,
      });
      return;
    } catch (err) {
      // If user dismissed native share sheet, don't overwrite clipboard unexpectedly
      if (err && err.name === 'AbortError') return;
    }
  }

  if (
    typeof navigator !== 'undefined' &&
    navigator.clipboard &&
    typeof navigator.clipboard.writeText === 'function'
  ) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(t.copiedToast);
      return;
    } catch {
      // Fall through to legacy copy
    }
  }

  showToast(t.copyFailedToast);
}

/* =========================================
   EVENT BINDING & INITIALIZATION
========================================= */

function initApp() {
  const savedLang = safeStorageGet(STORAGE_KEYS.lang);
  if (savedLang === 'bn' || savedLang === 'en') {
    state.currentLang = savedLang;
  }

  const savedSound = safeStorageGet(STORAGE_KEYS.sound);
  if (savedSound === 'false') {
    state.soundEnabled = false;
  }

  const langToggle = document.getElementById('langToggle');
  if (langToggle) {
    langToggle.addEventListener('click', () => {
      state.currentLang = state.currentLang === 'bn' ? 'en' : 'bn';
      safeStorageSet(STORAGE_KEYS.lang, state.currentLang);
      updateLanguage();
    });
  }

  const soundToggle = document.getElementById('soundToggle');
  if (soundToggle) {
    soundToggle.addEventListener('click', () => {
      state.soundEnabled = !state.soundEnabled;
      safeStorageSet(STORAGE_KEYS.sound, String(state.soundEnabled));
      updateSoundUI();
      if (state.soundEnabled) playTick(0.6);
    });
  }

  const nameInput = document.getElementById('nameInput');
  const clearNameBtn = document.getElementById('clearNameBtn');
  if (nameInput) {
    const syncClearButton = () => {
      if (clearNameBtn) {
        clearNameBtn.hidden = nameInput.value.length === 0;
      }
    };

    nameInput.addEventListener('input', () => {
      clearInputError();
      syncClearButton();
    });

    if (clearNameBtn) {
      clearNameBtn.addEventListener('click', () => {
        nameInput.value = '';
        clearInputError();
        syncClearButton();
        nameInput.focus();
      });
    }

    syncClearButton();
  }

  const spinBtn = document.getElementById('spinBtn');
  if (spinBtn) spinBtn.addEventListener('click', spinWheel);

  const modalOverlay = document.getElementById('modalOverlay');
  if (modalOverlay) modalOverlay.addEventListener('click', closeModal);

  const modalCloseX = document.getElementById('modalCloseX');
  if (modalCloseX) modalCloseX.addEventListener('click', closeModal);

  const ameenBtn = document.getElementById('ameenBtn');
  if (ameenBtn) ameenBtn.addEventListener('click', closeModal);

  const btnShare = document.getElementById('btnShare');
  if (btnShare) btnShare.addEventListener('click', shareResult);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && state.isModalOpen) {
      closeModal();
      return;
    }

    if (
      e.key === 'Enter' &&
      !state.isSpinning &&
      !state.isModalOpen &&
      document.activeElement === nameInput
    ) {
      e.preventDefault();
      spinWheel();
    }
  });

  let wheelResizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(wheelResizeTimer);
    wheelResizeTimer = setTimeout(drawWheel, 100);
  });

  initStarsCanvas();
  updateLanguage();

  // Redraw wheel once web fonts finish loading for crisp Bengali/English metrics
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(drawWheel).catch(() => {});
  }
}

if (typeof document !== 'undefined' && typeof window !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }
}

/* =========================================
   COMMONJS EXPORTS FOR UNIT TESTING
========================================= */

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    SEGMENTS,
    COLORS,
    ARABIC_BLESSINGS,
    TEXTS,
    DOA_INDEX,
    SEG_COUNT,
    SEG_DEG,
    state,
    normalizeAngle,
    canonicalTargetAngle,
    easeOutQuart,
    computeSpinTargetAngle,
    getSegmentIndexAtAngle,
    getTickBoundaryStep,
    getWheelSegments,
    pickNonRepeatingIndex,
    buildShareMessage,
    drawWheel,
    updateLanguage,
    spinWheel,
    showResult,
    closeModal,
    shareResult,
    initApp,
  };
}
