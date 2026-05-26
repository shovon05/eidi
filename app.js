/* ════════════════════════════════════════
   ঈদ সালামি স্পিনার — app.js
   ════════════════════════════════════════ */

'use strict';

// ── Wheel data ──────────────────────────────────────
const SEGMENTS = ["৳১০০", "৳৫০০", "৳১০০০", "দোয়া", "৳৫০", "৳২০"];
const COLORS = [
  ["#1a6e4a","#23975f"],
  ["#8b6914","#c9a01e"],
  ["#155e3c","#1d7d50"],
  ["#0c4530","#115a3a"],
  ["#7a5c10","#a87d18"],
  ["#124535","#175e47"]
];

const DOA_INDEX = 3; // দোয়া is always segment 3
const SEG_COUNT = SEGMENTS.length;
const SEG_DEG   = 360 / SEG_COUNT;

// দোয়া messages
const DOA_MSGS = [
  "আল্লাহ আপনার জীবন সুখময় করুন। আমীন। 🤲",
  "আপনার জন্য অনেক দোয়া রইল — টাকা না হলেও ভালোবাসা আছে! 💚",
  "দোয়া তো অমূল্য — টাকায় কি সব কেনা যায়? 🌙",
  "আল্লাহ আপনাকে দুনিয়া ও আখিরাতে উত্তম দান করুন। 🌟",
  "একটি খাঁটি দোয়া হাজার টাকার চেয়ে দামি। ঈদ মোবারক! ✨",
  "ভাগ্য বলছে — আপনি দোয়ার হকদার! সবচেয়ে বড় পুরস্কার। 🎁"
];

// ── State ───────────────────────────────────────────
let currentAngle = 0;
let isSpinning   = false;
let animFrame    = null;
let nameQueue    = [];      // queued names
let history      = [];      // [{name, result}]
let totalSpins   = 0;

// ── Audio ────────────────────────────────────────────
let audioCtx = null;
function getAudio() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  return audioCtx;
}
function playTick(speed) {
  try {
    const ac = getAudio();
    const o  = ac.createOscillator();
    const g  = ac.createGain();
    o.connect(g); g.connect(ac.destination);
    const slowness = Math.max(0, 1 - speed / 18);
    o.frequency.value = 420 + slowness * 340;
    g.gain.setValueAtTime(0.18 + slowness * 0.28, ac.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 0.06);
    o.type = 'triangle';
    o.start(ac.currentTime);
    o.stop(ac.currentTime + 0.07);
  } catch(e) {}
}
function playNearMiss() {
  try {
    const ac = getAudio();
    [300, 450, 600].forEach((freq, i) => {
      const o = ac.createOscillator(), g = ac.createGain();
      o.connect(g); g.connect(ac.destination);
      o.frequency.value = freq; o.type = 'sine';
      const t = ac.currentTime + i * 0.06;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.14, t + 0.04);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
      o.start(t); o.stop(t + 0.36);
    });
  } catch(e) {}
}
function playChime() {
  try {
    const ac = getAudio();
    [523, 659, 784, 1047].forEach((freq, i) => {
      const o = ac.createOscillator(), g = ac.createGain();
      o.connect(g); g.connect(ac.destination);
      o.frequency.value = freq; o.type = 'sine';
      const t = ac.currentTime + i * 0.12;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.12, t + 0.03);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.5);
      o.start(t); o.stop(t + 0.52);
    });
  } catch(e) {}
}

// ── Stars background ─────────────────────────────────
(function initStars() {
  const canvas = document.getElementById('stars-canvas');
  const ctx    = canvas.getContext('2d');
  let stars    = [];
  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
    stars = Array.from({length: 130}, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.3 + 0.2,
      speed: Math.random() * 0.007 + 0.003,
      phase: Math.random() * Math.PI * 2
    }));
  }
  function draw(t) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach(s => {
      const a = 0.25 + 0.55 * Math.abs(Math.sin(t * s.speed + s.phase));
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,240,180,${a})`;
      ctx.fill();
    });
    requestAnimationFrame(draw);
  }
  window.addEventListener('resize', resize);
  resize();
  requestAnimationFrame(draw);
})();

// ── Wheel drawing ─────────────────────────────────────
function drawWheel() {
  const canvas = document.getElementById('wheel');
  const size   = canvas.parentElement.clientWidth;
  canvas.width = size; canvas.height = size;
  canvas.style.transform = `rotate(${currentAngle}deg)`;
  const ctx = canvas.getContext('2d');
  const cx = size / 2, cy = size / 2, r = size / 2 - 2;
  const seg = (Math.PI * 2) / SEG_COUNT;

  SEGMENTS.forEach((label, i) => {
    const start = i * seg - Math.PI / 2;
    const end   = start + seg;
    const [c1, c2] = COLORS[i];

    // Segment fill
    const grad = ctx.createRadialGradient(cx * 0.6, cy * 0.6, r * 0.1, cx, cy, r);
    grad.addColorStop(0, c2); grad.addColorStop(1, c1);
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, start, end);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,0.28)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Highlight shimmer on top half of each slice
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r * 0.97, start, start + seg * 0.5);
    ctx.closePath();
    ctx.fillStyle = 'rgba(255,255,255,0.042)';
    ctx.fill();
    ctx.restore();

    // Label
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(start + seg / 2);
    ctx.textAlign = 'right';
    const isDoa = label === 'দোয়া';
    ctx.fillStyle  = isDoa ? '#f5c842' : 'rgba(255,255,255,0.9)';
    ctx.font = isDoa
      ? `bold ${size * 0.067}px 'Noto Sans Bengali', sans-serif`
      : `600 ${size * 0.059}px 'Noto Sans Bengali', sans-serif`;
    ctx.shadowColor = 'rgba(0,0,0,0.75)'; ctx.shadowBlur = 4;
    ctx.fillText(label, r * 0.86, size * 0.023);
    // Moon icon next to দোয়া
    if (isDoa) {
      ctx.font = `${size * 0.055}px serif`;
      ctx.fillStyle = 'rgba(245,200,66,0.7)';
      ctx.fillText('🌙', r * 0.55, size * 0.024);
    }
    ctx.restore();
  });

  // Outer ring stroke
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(245,200,66,0.38)';
  ctx.lineWidth = 2.5;
  ctx.stroke();
}

window.addEventListener('resize', drawWheel);
drawWheel();

// ── Physics helpers ───────────────────────────────────
function canonicalAngle(idx) {
  const raw = 360 - idx * SEG_DEG - SEG_DEG / 2;
  return ((raw % 360) + 360) % 360;
}
function targetAngle(idx, minAdvance) {
  const canonical = canonicalAngle(idx);
  const cur = ((currentAngle % 360) + 360) % 360;
  let delta = canonical - cur;
  if (delta < 0) delta += 360;
  if (delta === 0) delta = 360;
  while (delta < minAdvance) delta += 360;
  return currentAngle + delta;
}
function nearMissAngle(minAdvance) {
  const doaCanonical = canonicalAngle(DOA_INDEX);
  const nm = ((doaCanonical - SEG_DEG / 2 + 5) % 360 + 360) % 360;
  const cur = ((currentAngle % 360) + 360) % 360;
  let delta = nm - cur;
  if (delta < 0) delta += 360;
  if (delta === 0) delta = 360;
  while (delta < minAdvance) delta += 360;
  return currentAngle + delta;
}
function easeOutExpo(t) { return t >= 1 ? 1 : 1 - Math.pow(2, -10 * t); }
function easeInOutQuad(t) { return t < 0.5 ? 2*t*t : 1 - Math.pow(-2*t+2,2)/2; }

// ── Name queue helpers ────────────────────────────────
function addNameToQueue() {
  const inp  = document.getElementById('nameInput');
  const name = inp.value.trim();
  if (!name) { shakeInput(); return; }
  if (nameQueue.includes(name)) {
    // duplicate — flash
    inp.style.borderColor = '#f5c842';
    setTimeout(() => inp.style.borderColor = '', 800);
    return;
  }
  nameQueue.push(name);
  inp.value = '';
  renderQueue();
  updateSpinBtn();
  document.querySelector('.queue-hint').classList.toggle('visible', nameQueue.length > 1);
}

function removeFromQueue(idx) {
  nameQueue.splice(idx, 1);
  renderQueue();
  updateSpinBtn();
  document.querySelector('.queue-hint').classList.toggle('visible', nameQueue.length > 1);
}

function renderQueue() {
  const row = document.getElementById('queueRow');
  row.innerHTML = '';
  nameQueue.forEach((name, i) => {
    const chip = document.createElement('div');
    chip.className = 'queue-chip';
    chip.innerHTML = `<span class="chip-name">${escapeHtml(name)}</span>
      <button class="chip-remove" onclick="removeFromQueue(${i})" title="সরান">✕</button>`;
    row.appendChild(chip);
  });
}

function updateSpinBtn() {
  const btn = document.getElementById('spinBtn');
  const lbl = document.getElementById('spinBtnName');
  if (nameQueue.length > 0) {
    btn.disabled = false;
    lbl.textContent = nameQueue[0];
    lbl.style.display = 'inline';
  } else {
    lbl.style.display = 'none';
  }
}

function escapeHtml(s) {
  return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

// ── Main spin ─────────────────────────────────────────
function spinWheel() {
  if (nameQueue.length === 0) { shakeInput(); return; }
  if (isSpinning) return;

  const name = nameQueue[0];
  isSpinning = true;

  try { getAudio().resume(); } catch(e) {}

  const btn    = document.getElementById('spinBtn');
  const canvas = document.getElementById('wheel');
  const ptr    = document.querySelector('.pointer');
  const outer  = document.getElementById('wheelOuter');

  btn.disabled = true;
  outer.classList.add('is-spinning');

  // Phase timing
  const PHASE1_MS = 4200;
  const PAUSE_MS  = 680;
  const PHASE2_MS = 1350;

  const nmTarget = nearMissAngle(5 * 360 + Math.random() * 360);
  const p1Angle0 = currentAngle;
  let p2Target = null, p2Angle0 = null;
  let phase = 1, t0 = null, lastSeg = -1, pausePending = false;

  function frame(now) {
    if (t0 === null) t0 = now;
    const elapsed = now - t0;

    // ── Phase 1: fast spin to near-miss ──
    if (phase === 1) {
      const t     = Math.min(elapsed / PHASE1_MS, 1);
      const eased = easeOutExpo(t);
      currentAngle = p1Angle0 + (nmTarget - p1Angle0) * eased;
      canvas.style.transform = `rotate(${currentAngle}deg)`;

      const speed = (nmTarget - p1Angle0) * Math.pow(2, -10 * t) * Math.LN2 * 10 / PHASE1_MS;
      const seg   = Math.floor(((currentAngle % 360) + 360) % 360 / SEG_DEG);
      if (seg !== lastSeg) {
        lastSeg = seg;
        playTick(speed * 1000);
        ptr.style.transition = 'transform 0.03s';
        ptr.style.transform  = 'rotate(14deg) scaleY(1.4)';
        setTimeout(() => { ptr.style.transform = ''; ptr.style.transition = 'transform 0.08s'; }, 55);
      }

      if (t < 1) {
        animFrame = requestAnimationFrame(frame);
      } else if (!pausePending) {
        pausePending = true;
        currentAngle = nmTarget;
        canvas.style.transform = `rotate(${currentAngle}deg)`;

        // Near-miss visual + sound
        playNearMiss();
        outer.style.transition  = 'box-shadow 0.1s';
        outer.style.boxShadow   = '0 0 0 4px rgba(255,140,0,0.8), 0 0 80px rgba(255,100,0,0.45), 0 24px 64px rgba(0,0,0,0.6)';
        ptr.style.transform     = 'rotate(-22deg) scaleY(1.65)';
        setTimeout(() => { ptr.style.transform = 'rotate(10deg)'; }, 110);
        setTimeout(() => { ptr.style.transform = ''; }, 220);

        setTimeout(() => {
          outer.style.boxShadow = '';
          p2Angle0 = currentAngle;
          const cur = ((currentAngle % 360) + 360) % 360;
          let fwd = canonicalAngle(DOA_INDEX) - cur;
          if (fwd <= 2) fwd += 360;
          p2Target = currentAngle + fwd;
          phase = 2; t0 = null; lastSeg = -1;
          animFrame = requestAnimationFrame(frame);
        }, PAUSE_MS);
      }

    // ── Phase 2: slow crawl to দোয়া ──
    } else if (phase === 2) {
      const t     = Math.min(elapsed / PHASE2_MS, 1);
      const eased = easeInOutQuad(t);
      currentAngle = p2Angle0 + (p2Target - p2Angle0) * eased;
      canvas.style.transform = `rotate(${currentAngle}deg)`;

      const seg = Math.floor(((currentAngle % 360) + 360) % 360 / SEG_DEG);
      if (seg !== lastSeg) {
        lastSeg = seg;
        playTick(2);
        ptr.style.transition = 'transform 0.05s';
        ptr.style.transform  = 'rotate(11deg) scaleY(1.3)';
        setTimeout(() => { ptr.style.transform = ''; ptr.style.transition = 'transform 0.1s'; }, 85);
      }

      if (t < 1) {
        animFrame = requestAnimationFrame(frame);
      } else {
        currentAngle = p2Target;
        canvas.style.transform = `rotate(${currentAngle}deg)`;
        isSpinning = false;
        outer.classList.remove('is-spinning');
        setTimeout(() => showResult(name), 360);
      }
    }
  }

  animFrame = requestAnimationFrame(frame);
}

// ── Show result modal ─────────────────────────────────
function showResult(name) {
  // Pop from queue
  nameQueue.shift();
  renderQueue();

  // Record history
  totalSpins++;
  history.unshift({ name, result: 'দোয়া' });
  renderHistory();
  updateStats();

  // Button label
  const btn = document.getElementById('spinBtn');
  btn.disabled = nameQueue.length === 0;
  updateSpinBtn();

  // Next name hint in modal
  const nextBadge = document.getElementById('nextNameBadge');
  const nextName  = nameQueue[0];
  if (nextName) {
    nextBadge.textContent = `পরবর্তী: ${nextName} →`;
    nextBadge.classList.add('visible');
  } else {
    nextBadge.classList.remove('visible');
  }

  // Fill modal content
  const msg = DOA_MSGS[Math.floor(Math.random() * DOA_MSGS.length)];
  document.getElementById('modalName').textContent = `প্রিয় ${name} — আপনার জন্য...`;
  document.getElementById('modalMessage').textContent = msg;

  // Show/hide "spin again" button based on queue
  const btnAgain = document.getElementById('btnSpinAgain');
  btnAgain.style.display = nameQueue.length > 0 ? 'inline-flex' : 'none';
  if (nameQueue.length > 0) {
    btnAgain.textContent = `${nameQueue[0]} →`;
  }

  // Show modal
  const modal   = document.getElementById('resultModal');
  const overlay = document.getElementById('modalOverlay');
  overlay.style.display = 'block';
  modal.style.display   = 'block';
  setTimeout(() => modal.classList.add('show'), 20);

  // Confetti
  playChime();
  setTimeout(() => {
    confetti({ particleCount: 65, spread: 75, colors: ['#f5c842','#0d9b6e','#ffe680','#16c98e'], origin: {y: 0.6} });
    setTimeout(() => confetti({ particleCount: 45, spread: 95, angle: 60, colors: ['#f5c842','#0d9b6e'], origin: {x:0, y:0.6} }), 280);
    setTimeout(() => confetti({ particleCount: 45, spread: 95, angle: 120, colors: ['#f5c842','#0d9b6e'], origin: {x:1, y:0.6} }), 380);
  }, 80);
}

function closeModal() {
  const modal = document.getElementById('resultModal');
  modal.classList.remove('show');
  setTimeout(() => {
    modal.style.display   = 'none';
    document.getElementById('modalOverlay').style.display = 'none';
  }, 380);
}

function spinNext() {
  closeModal();
  setTimeout(spinWheel, 480);
}

// ── Share result ───────────────────────────────────────
function shareResult() {
  const name = history[0]?.name || '';
  const text = `🌙 ঈদ সালামি স্পিনার!\n\nআমি ${name} স্পিন করলাম এবং পেলাম: দোয়া 🤲\n"একটি খাঁটি দোয়া হাজার টাকার চেয়ে দামি।"\n\nঈদ মোবারক! ✨`;
  if (navigator.share) {
    navigator.share({ title: 'ঈদ সালামি স্পিনার', text }).catch(() => copyText(text));
  } else {
    copyText(text);
  }
}
function copyText(text) {
  navigator.clipboard?.writeText(text).then(() => {
    const btn = document.getElementById('btnShare');
    const orig = btn.textContent;
    btn.textContent = 'কপি হয়েছে ✓';
    setTimeout(() => btn.textContent = orig, 2000);
  }).catch(() => {});
}

// ── History panel ──────────────────────────────────────
function renderHistory() {
  const panel = document.getElementById('historyPanel');
  const list  = document.getElementById('historyList');

  if (history.length === 0) {
    panel.classList.remove('visible');
    return;
  }
  panel.classList.add('visible');

  list.innerHTML = '';
  history.forEach((entry, i) => {
    const item = document.createElement('div');
    item.className = 'history-item';
    const cls = entry.result === 'দোয়া' ? 'doa' : 'money';
    item.innerHTML = `
      <span class="history-num">${history.length - i}</span>
      <span class="history-name">${escapeHtml(entry.name)}</span>
      <span class="history-result ${cls}">${escapeHtml(entry.result)}</span>`;
    list.appendChild(item);
  });
}

function clearHistory() {
  history = []; totalSpins = 0;
  renderHistory();
  updateStats();
}

function updateStats() {
  document.getElementById('statSpins').textContent = totalSpins;
  const doaCount = history.filter(h => h.result === 'দোয়া').length;
  document.getElementById('statDoa').textContent   = doaCount;
}

// ── Input helpers ──────────────────────────────────────
function shakeInput() {
  const inp = document.getElementById('nameInput');
  inp.classList.add('error');
  inp.placeholder = 'আগে নাম দিন! 😅';
  setTimeout(() => {
    inp.classList.remove('error');
    inp.placeholder = 'নাম দিন এখানে...';
  }, 1400);
}

// ── Keyboard shortcuts ─────────────────────────────────
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
  if (e.key === 'Enter') {
    const modal = document.getElementById('resultModal');
    // If input focused → add to queue
    if (document.activeElement === document.getElementById('nameInput')) {
      addNameToQueue();
    } else if (modal.style.display === 'none' || !modal.classList.contains('show')) {
      // nothing focused → spin
      spinWheel();
    }
  }
});
