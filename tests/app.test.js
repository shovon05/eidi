'use strict';

const { describe, it, beforeEach, afterEach } = require('node:test');
const assert = require('node:assert/strict');

const {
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
} = require('../app.js');

/* =========================================
   1. WHEEL ANGLE & PHYSICS TESTS
========================================= */

describe('Wheel angle math & multi-spin accuracy', () => {
  it('normalizes positive, negative, and overflow angles into [0, 360)', () => {
    assert.equal(normalizeAngle(0), 0);
    assert.equal(normalizeAngle(360), 0);
    assert.equal(normalizeAngle(725), 5);
    assert.equal(normalizeAngle(-90), 270);
    assert.equal(normalizeAngle(-450), 270);
  });

  it('canonicalTargetAngle places every segment center directly under top pointer', () => {
    for (let idx = 0; idx < SEG_COUNT; idx += 1) {
      const target = canonicalTargetAngle(idx);
      assert.equal(getSegmentIndexAtAngle(target), idx);
    }
  });

  it('always lands on DOA_INDEX across 25 consecutive spins regardless of starting angle', () => {
    let angle = 0;
    for (let spin = 0; spin < 25; spin += 1) {
      const offset = ((spin % 9) - 4) * 3; // [-12, +12] deg
      const nextAngle = computeSpinTargetAngle(angle, {
        targetIndex: DOA_INDEX,
        segCount: SEG_COUNT,
        extraSpins: 4 + (spin % 2),
        offset,
      });

      assert.ok(
        nextAngle - angle >= 4 * 360,
        `Spin ${spin + 1} should rotate forward at least 4 full turns`
      );
      assert.equal(
        getSegmentIndexAtAngle(nextAngle),
        DOA_INDEX,
        `Spin ${spin + 1} landed on wrong segment at angle ${nextAngle}`
      );
      angle = nextAngle;
    }
  });

  it('clamps extreme offsets so the pointer never lands near a slice border', () => {
    const tooLargeOffset = computeSpinTargetAngle(0, { offset: 999 });
    const tooNegativeOffset = computeSpinTargetAngle(0, { offset: -999 });

    assert.equal(getSegmentIndexAtAngle(tooLargeOffset), DOA_INDEX);
    assert.equal(getSegmentIndexAtAngle(tooNegativeOffset), DOA_INDEX);
  });

  it('easeOutQuart avoids stroboscopic wagon-wheel freezing on 60deg segments', () => {
    assert.equal(easeOutQuart(0), 0);
    assert.equal(easeOutQuart(-0.5), 0);
    assert.equal(easeOutQuart(1), 1);
    assert.equal(easeOutQuart(1.5), 1);

    // Simulate worst-case spin: 5 turns + 359deg delta over 4800ms at 60fps
    const totalDeg = 5 * 360 + 359;
    const durationMs = 4800;
    const frameMs = 1000 / 60;

    let maxStepDeg = 0;
    let prevAngle = 0;
    for (let tMs = frameMs; tMs <= durationMs; tMs += frameMs) {
      const progress = Math.min(tMs / durationMs, 1);
      const angle = totalDeg * easeOutQuart(progress);
      const step = angle - prevAngle;
      assert.ok(step >= 0, 'Rotation must be monotonically non-decreasing');
      if (step > maxStepDeg) maxStepDeg = step;
      prevAngle = angle;
    }

    // Must stay strictly below half a segment (30deg) per frame so amounts visibly spin
    assert.ok(
      maxStepDeg < SEG_DEG * 0.5,
      `Peak frame step ${maxStepDeg.toFixed(2)}° exceeds safe anti-strobe limit (${SEG_DEG * 0.5}°)`
    );
  });

  it('getTickBoundaryStep increments cleanly at every slice boundary', () => {
    assert.equal(getTickBoundaryStep(0), 0);
    assert.equal(getTickBoundaryStep(59.9), 0);
    assert.equal(getTickBoundaryStep(60), 1);
    assert.equal(getTickBoundaryStep(150), 2);
    assert.equal(getTickBoundaryStep(360), 6);
  });
});

/* =========================================
   2. DATA INTEGRITY & BILINGUAL COPY TESTS
========================================= */

describe('Localization & data integrity', () => {
  it('has matching keys in bn and en TEXTS dictionaries', () => {
    const bnKeys = Object.keys(TEXTS.bn).sort();
    const enKeys = Object.keys(TEXTS.en).sort();
    assert.deepEqual(bnKeys, enKeys);
  });

  it('has matching segment counts, colors, and DOA slice placement', () => {
    assert.equal(SEGMENTS.bn.length, SEG_COUNT);
    assert.equal(SEGMENTS.en.length, SEG_COUNT);
    assert.equal(COLORS.length, SEG_COUNT);
    assert.equal(SEGMENTS.bn[DOA_INDEX], 'দোয়া');
    assert.equal(SEGMENTS.en[DOA_INDEX], 'DOA');
    assert.deepEqual(getWheelSegments('unknown'), SEGMENTS.bn);
  });

  it('contains rich non-empty Doa messages and Arabic blessings', () => {
    assert.ok(TEXTS.bn.doa.length >= 20);
    assert.ok(TEXTS.en.doa.length >= 20);
    assert.ok(ARABIC_BLESSINGS.length >= 2);
    for (const msg of [...TEXTS.bn.doa, ...TEXTS.en.doa, ...ARABIC_BLESSINGS]) {
      assert.equal(typeof msg, 'string');
      assert.ok(msg.trim().length > 0);
    }
  });

  it('pickNonRepeatingIndex avoids repeating the previous index', () => {
    for (let prev = 0; prev < 5; prev += 1) {
      const picked = pickNonRepeatingIndex(5, prev, () => prev / 5);
      assert.notEqual(picked, prev);
      assert.ok(picked >= 0 && picked < 5);
    }
    assert.equal(pickNonRepeatingIndex(1, 0), 0);
  });

  it('buildShareMessage personalizes message in both Bangla and English', () => {
    const bnShare = buildShareMessage({
      lang: 'bn',
      name: 'Shovon',
      doaMessage: 'আল্লাহ আপনাকে ভালো রাখুন।',
    });
    assert.match(bnShare, /Shovon/);
    assert.match(bnShare, /আল্লাহ আপনাকে ভালো রাখুন।/);

    const enShare = buildShareMessage({
      lang: 'en',
      name: 'Ayesha',
      doaMessage: 'May Allah bless you.',
    });
    assert.match(enShare, /Ayesha/);
    assert.match(enShare, /May Allah bless you\./);
  });
});

/* =========================================
   3. DOM & CANVAS INTEGRATION TESTS
========================================= */

function createMockCanvasContext(drawnTexts) {
  const gradStub = { addColorStop: () => {} };
  return {
    setTransform: () => {},
    clearRect: () => {},
    createRadialGradient: () => gradStub,
    beginPath: () => {},
    moveTo: () => {},
    lineTo: () => {},
    arc: () => {},
    closePath: () => {},
    fill: () => {},
    stroke: () => {},
    save: () => {},
    restore: () => {},
    translate: () => {},
    rotate: () => {},
    fillText: (txt) => drawnTexts.push(txt),
  };
}

function createMockElement(id, drawnTexts = []) {
  const classes = new Set();
  const attrs = new Map();
  const ctx = id === 'wheel' ? createMockCanvasContext(drawnTexts) : null;
  return {
    id,
    textContent: '',
    value: '',
    placeholder: '',
    disabled: false,
    hidden: false,
    width: 0,
    height: 0,
    offsetWidth: 100,
    style: {},
    parentElement: { clientWidth: 340 },
    classList: {
      add: (c) => classes.add(c),
      remove: (c) => classes.delete(c),
      toggle: (c, force) => (force ? classes.add(c) : classes.delete(c)),
      contains: (c) => classes.has(c),
    },
    setAttribute: (k, v) => attrs.set(k, String(v)),
    getAttribute: (k) => attrs.get(k),
    focus: () => {},
    getContext: () => ctx,
  };
}

describe('DOM & Canvas controller behavior (mocked browser environment)', () => {
  let elements;
  let clipboardWritten;
  let drawnTexts;
  let rafQueue;

  beforeEach(() => {
    state.currentLang = 'bn';
    state.currentAngle = 0;
    state.isSpinning = false;
    state.isModalOpen = false;
    state.soundEnabled = true;
    state.lastDoaIndex = -1;
    state.lastArabicIndex = -1;
    state.lastRecipientName = '';
    state.lastDoaMessage = '';
    clipboardWritten = null;
    drawnTexts = [];
    rafQueue = [];

    const ids = [
      'badgeText',
      'mainTitle',
      'subtitle',
      'inputLabel',
      'nameInput',
      'inputError',
      'spinBtn',
      'spinBtnText',
      'spinHint',
      'modalTitle',
      'modalDoaText',
      'modalName',
      'modalMessage',
      'modalDoaArabic',
      'resultModal',
      'modalOverlay',
      'btnShare',
      'ameenBtn',
      'footerText',
      'langToggle',
      'soundToggle',
      'soundIcon',
      'soundText',
      'wheel',
      'wheelOuter',
      'wheelPointer',
      'toast',
    ];
    elements = Object.fromEntries(ids.map((id) => [id, createMockElement(id, drawnTexts)]));

    global.document = {
      documentElement: { lang: 'bn' },
      title: '',
      getElementById: (id) => elements[id] || null,
    };

    global.window = {
      devicePixelRatio: 2,
      requestAnimationFrame: (cb) => {
        rafQueue.push(cb);
        return rafQueue.length;
      },
    };

    Object.defineProperty(global, 'navigator', {
      configurable: true,
      value: {
        clipboard: {
          writeText: async (txt) => {
            clipboardWritten = txt;
          },
        },
      },
    });
  });

  afterEach(() => {
    clearTimeout(state.toastTimer);
    clearTimeout(state.pointerTimer);
    clearTimeout(state.modalShowTimer);
    clearTimeout(state.modalHideTimer);
    delete global.document;
    delete global.window;
    delete global.navigator;
  });

  it('drawWheel renders all 6 slice labels at 2x HiDPI and preserves rotation transform', () => {
    state.currentAngle = 150;
    drawWheel();

    assert.equal(elements.wheel.width, 680);
    assert.equal(elements.wheel.height, 680);
    assert.equal(elements.wheel.style.transform, 'rotate(150deg)');
    for (const label of SEGMENTS.bn) {
      assert.ok(drawnTexts.includes(label), `Missing slice label "${label}" on canvas`);
    }
  });

  it('updateLanguage syncs Bangla and English DOM labels and redraws wheel', () => {
    state.currentLang = 'en';
    updateLanguage();
    assert.equal(global.document.documentElement.lang, 'en');
    assert.equal(elements.mainTitle.textContent, TEXTS.en.title);
    assert.equal(elements.langToggle.textContent, 'বাংলা');
    for (const label of SEGMENTS.en) {
      assert.ok(drawnTexts.includes(label), `Missing English slice label "${label}"`);
    }

    state.currentLang = 'bn';
    updateLanguage();
    assert.equal(global.document.documentElement.lang, 'bn');
    assert.equal(elements.mainTitle.textContent, TEXTS.bn.title);
    assert.equal(elements.langToggle.textContent, 'English');
  });

  it('spinWheel rejects empty name with inline error and does not spin', () => {
    elements.nameInput.value = '   ';
    spinWheel();

    assert.equal(state.isSpinning, false);
    assert.equal(elements.nameInput.classList.contains('error'), true);
    assert.equal(elements.inputError.textContent, TEXTS.bn.emptyNameError);
  });

  it('spinWheel animates rotation smoothly across frames and lands on DOA on consecutive spins', () => {
    elements.nameInput.value = 'Shovon';

    for (let spin = 0; spin < 2; spin += 1) {
      spinWheel();
      assert.equal(state.isSpinning, true);
      assert.equal(elements.spinBtn.disabled, true);
      assert.equal(elements.wheelOuter.classList.contains('is-spinning'), true);

      const seenAngles = [];
      let simTime = 1000 * (spin + 1) * 10;
      while (rafQueue.length > 0) {
        const cb = rafQueue.shift();
        cb(simTime);
        seenAngles.push(state.currentAngle);
        simTime += 500;
      }

      assert.ok(seenAngles.length >= 10, 'Wheel should animate across multiple frames');
      assert.ok(
        seenAngles[seenAngles.length - 1] > seenAngles[0] + 360 * 3,
        'Wheel transform angle must visibly advance across frames'
      );
      assert.equal(state.isSpinning, false);
      assert.equal(state.isModalOpen, true);
      assert.equal(getSegmentIndexAtAngle(state.currentAngle), DOA_INDEX);
      assert.equal(elements.wheel.style.transform, `rotate(${state.currentAngle}deg)`);

      closeModal();
    }
  });

  it('showResult opens modal safely even when confetti CDN fails to load, and closeModal resets state', () => {
    showResult('Shovon');
    assert.equal(state.isModalOpen, true);
    assert.equal(elements.resultModal.style.display, 'block');
    assert.equal(elements.modalOverlay.style.display, 'block');
    assert.match(elements.modalName.textContent, /Shovon/);
    assert.ok(elements.modalMessage.textContent.length > 0);

    closeModal();
    assert.equal(state.isModalOpen, false);
    assert.equal(elements.resultModal.getAttribute('aria-hidden'), 'true');
  });

  it('shareResult copies personalized Dua to clipboard and shows toast feedback', async () => {
    state.currentLang = 'en';
    state.lastRecipientName = 'Nadia';
    state.lastDoaMessage = 'May peace be with you.';

    await shareResult();
    assert.ok(clipboardWritten.includes('Nadia'));
    assert.ok(clipboardWritten.includes('May peace be with you.'));
    assert.equal(elements.toast.textContent, TEXTS.en.copiedToast);
    assert.equal(elements.toast.classList.contains('show'), true);
  });
});
