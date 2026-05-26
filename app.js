'use strict';

/* =========================================
   EID SALAMI SPINNER
========================================= */

const SEGMENTS = [
  "৳১০০",
  "৳৫০০",
  "৳১০০০",
  "দোয়া",
  "৳৫০",
  "৳২০"
];

const COLORS = [
  ["#1a6e4a","#23975f"],
  ["#8b6914","#c9a01e"],
  ["#155e3c","#1d7d50"],
  ["#0c4530","#115a3a"],
  ["#7a5c10","#a87d18"],
  ["#124535","#175e47"]
];

const DOA_INDEX = 3;
const SEG_COUNT = SEGMENTS.length;
const SEG_DEG = 360 / SEG_COUNT;

const DOA_MSGS = [

  "আল্লাহ আপনার জীবন সুখময় করুন। আমীন। 🤲",

  "আপনার জন্য অনেক দোয়া রইল। 🌙",

  "দোয়া তো অমূল্য — টাকায় কি সব কেনা যায়? ✨",

  "আল্লাহ আপনাকে উত্তম দুনিয়া ও আখিরাতে দান করুন। 💚",

  "একটি খাঁটি দোয়া হাজার টাকার চেয়ে দামি। 🌟",

  "আপনার জীবনে বরকত, শান্তি ও সুখ নেমে আসুক। 🌸",

  "ঈদের আনন্দ আপনার হৃদয় ভরে তুলুক। ✨",

  "আল্লাহ আপনার সকল নেক আশা পূরণ করুন। 🤍",

  "আপনার জন্য অফুরন্ত রহমত ও ভালোবাসা রইল। 🌙",

  "জীবনের প্রতিটি পথে আল্লাহ আপনার সহায় হোন। 🤲",

  "আপনার ঘর ভরে উঠুক শান্তি ও হাসিতে। 💫",

  "ঈদ হোক আপনার জীবনের নতুন সুখের শুরু। 🌟",

  "আল্লাহ আপনার দুঃখগুলো ক্ষমা করে দিক। 💚",

  "আপনার প্রতিটি দিন হোক বরকতময়। ✨",

  "দোয়ার চেয়ে সুন্দর উপহার আর কিছু নেই। 🤍",

  "আল্লাহ আপনার রিজিক ও সুখ বাড়িয়ে দিন। 🌸",

  "আপনার জীবনে নেমে আসুক চাঁদের মতো প্রশান্তি। 🌙",

  "হাসি, সুখ আর শান্তিতে কাটুক আপনার দিনগুলো। 💫",

  "আল্লাহ আপনাকে সর্বদা হেফাজতে রাখুন। 🤲",

  "আপনার হৃদয় ভরে উঠুক ঈদের আনন্দে। ✨",

  "আপনার জন্য রইল অন্তরের গভীর দোয়া। 💚",

  "আল্লাহ আপনার পরিবারকে সুখে রাখুক। 🌸",

  "প্রতিটি সকাল হোক আপনার জন্য রহমতের বার্তা। 🌙",

  "আপনার জীবনের প্রতিটি অধ্যায় সুন্দর হোক। ✨",

  "ভালোবাসা, শান্তি ও বরকতে ভরে উঠুক আপনার জীবন। 🤍",

  "আল্লাহ আপনাকে নেক পথে অটল রাখুক। 🤲",

  "আপনার মন থেকে সব কষ্ট দূর হয়ে যাক। 💫",

  "ঈদের খুশি আপনার জীবনে দীর্ঘস্থায়ী হোক। 🌟",

  "আপনার জন্য রইল চাঁদের আলোয় ভরা শুভেচ্ছা। 🌙",

  "আল্লাহ আপনার মুখে সবসময় হাসি রাখুন। 💚"

];

let currentAngle = 0;
let isSpinning = false;

/* =========================================
   AUDIO
========================================= */

let audioCtx = null;

function getAudio() {
  if (!audioCtx) {
    audioCtx = new (
      window.AudioContext ||
      window.webkitAudioContext
    )();
  }

  return audioCtx;
}

function playTick(speed) {

  try {

    const ac = getAudio();

    const osc = ac.createOscillator();
    const gain = ac.createGain();

    osc.connect(gain);
    gain.connect(ac.destination);

    const slowness = Math.max(0, 1 - speed / 18);

    osc.frequency.value = 420 + slowness * 340;

    gain.gain.setValueAtTime(
      0.18 + slowness * 0.28,
      ac.currentTime
    );

    gain.gain.exponentialRampToValueAtTime(
      0.001,
      ac.currentTime + 0.06
    );

    osc.type = 'triangle';

    osc.start(ac.currentTime);
    osc.stop(ac.currentTime + 0.07);

  } catch(e) {}

}

function playChime() {

  try {

    const ac = getAudio();

    [523,659,784,1047].forEach((freq,i)=>{

      const osc = ac.createOscillator();
      const gain = ac.createGain();

      osc.connect(gain);
      gain.connect(ac.destination);

      osc.frequency.value = freq;

      const t = ac.currentTime + i * 0.12;

      gain.gain.setValueAtTime(0,t);

      gain.gain.linearRampToValueAtTime(
        0.12,
        t + 0.03
      );

      gain.gain.exponentialRampToValueAtTime(
        0.001,
        t + 0.5
      );

      osc.start(t);
      osc.stop(t + 0.52);

    });

  } catch(e){}

}

/* =========================================
   STARS
========================================= */

(function(){

  const canvas = document.getElementById('stars-canvas');
  const ctx = canvas.getContext('2d');

  let stars = [];

  function resize(){

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    stars = Array.from({length:120},()=>({

      x:Math.random() * canvas.width,
      y:Math.random() * canvas.height,

      r:Math.random() * 1.3 + 0.2,

      speed:Math.random() * 0.007 + 0.003,

      phase:Math.random() * Math.PI * 2

    }));

  }

  function draw(t){

    ctx.clearRect(
      0,
      0,
      canvas.width,
      canvas.height
    );

    stars.forEach(star=>{

      const alpha =
        0.25 +
        0.55 *
        Math.abs(
          Math.sin(
            t * star.speed + star.phase
          )
        );

      ctx.beginPath();

      ctx.arc(
        star.x,
        star.y,
        star.r,
        0,
        Math.PI * 2
      );

      ctx.fillStyle =
        `rgba(255,240,180,${alpha})`;

      ctx.fill();

    });

    requestAnimationFrame(draw);

  }

  resize();

  window.addEventListener(
    'resize',
    resize
  );

  requestAnimationFrame(draw);

})();

/* =========================================
   DRAW WHEEL
========================================= */

function drawWheel(){

  const canvas = document.getElementById('wheel');

  const size =
    canvas.parentElement.clientWidth;

  canvas.width = size;
  canvas.height = size;

  canvas.style.transform =
    `rotate(${currentAngle}deg)`;

  const ctx = canvas.getContext('2d');

  const cx = size / 2;
  const cy = size / 2;

  const r = size / 2 - 2;

  const seg =
    (Math.PI * 2) / SEG_COUNT;

  SEGMENTS.forEach((label,i)=>{

    const start =
      i * seg - Math.PI / 2;

    const end = start + seg;

    const [c1,c2] = COLORS[i];

    const grad =
      ctx.createRadialGradient(
        cx * 0.6,
        cy * 0.6,
        r * 0.1,
        cx,
        cy,
        r
      );

    grad.addColorStop(0,c2);
    grad.addColorStop(1,c1);

    ctx.beginPath();

    ctx.moveTo(cx,cy);

    ctx.arc(
      cx,
      cy,
      r,
      start,
      end
    );

    ctx.closePath();

    ctx.fillStyle = grad;
    ctx.fill();

    ctx.strokeStyle =
      'rgba(0,0,0,0.28)';

    ctx.lineWidth = 1.5;

    ctx.stroke();

    /* LABEL */

    ctx.save();

    ctx.translate(cx,cy);

    ctx.rotate(start + seg / 2);

    ctx.textAlign = 'right';

    const isDoa =
      label === 'দোয়া';

    ctx.fillStyle =
      isDoa
      ? '#f5c842'
      : 'rgba(255,255,255,0.92)';

    ctx.font =
      isDoa
      ? `bold ${size * 0.067}px 'Noto Sans Bengali'`
      : `600 ${size * 0.059}px 'Noto Sans Bengali'`;

    ctx.shadowColor =
      'rgba(0,0,0,0.75)';

    ctx.shadowBlur = 4;

    ctx.fillText(
      label,
      r * 0.86,
      size * 0.023
    );

    if(isDoa){

      ctx.font =
        `${size * 0.055}px serif`;

      ctx.fillStyle =
        'rgba(245,200,66,0.7)';

      ctx.fillText(
        '🌙',
        r * 0.55,
        size * 0.024
      );

    }

    ctx.restore();

  });

  ctx.beginPath();

  ctx.arc(
    cx,
    cy,
    r,
    0,
    Math.PI * 2
  );

  ctx.strokeStyle =
    'rgba(245,200,66,0.38)';

  ctx.lineWidth = 2.5;

  ctx.stroke();

}

drawWheel();

window.addEventListener(
  'resize',
  drawWheel
);

/* =========================================
   HELPERS
========================================= */

function canonicalAngle(idx){

  const raw =
    360 -
    idx * SEG_DEG -
    SEG_DEG / 2;

  return ((raw % 360) + 360) % 360;

}

function easeOutExpo(t){

  return t >= 1
    ? 1
    : 1 - Math.pow(2,-10 * t);

}

/* =========================================
   SPIN
========================================= */

function function spinWheel(){

  if(isSpinning) return;

  const input =
    document.getElementById('nameInput');

  const name =
    input.value.trim();

  if(!name){

    shakeInput();
    return;

  }

  try{
    getAudio().resume();
  }catch(e){}

  isSpinning = true;

  const button =
    document.getElementById('spinBtn');

  const wheel =
    document.getElementById('wheel');

  const pointer =
    document.querySelector('.pointer');

  const outer =
    document.getElementById('wheelOuter');

  button.disabled = true;

  outer.classList.add('is-spinning');

  /* ALWAYS TARGET DOA */

  const doaAngle =
    360 -
    (DOA_INDEX * SEG_DEG) -
    (SEG_DEG / 2);

  /* RANDOM EXTRA SPINS */

  const extraSpins =
    5 + Math.floor(Math.random() * 3);

  /* RANDOM SMALL OFFSET */

  const randomOffset =
    (Math.random() * 12) - 6;

  const target =
    currentAngle +
    (extraSpins * 360) +
    doaAngle +
    randomOffset;

  const startAngle =
    currentAngle;

  const duration =
    5000 +
    Math.random() * 1200;

  let startTime = null;

  let lastSeg = -1;

  function animate(now){

    if(!startTime)
      startTime = now;

    const elapsed =
      now - startTime;

    const t =
      Math.min(
        elapsed / duration,
        1
      );

    const eased =
      easeOutExpo(t);

    currentAngle =
      startAngle +
      (target - startAngle) * eased;

    wheel.style.transform =
      `rotate(${currentAngle}deg)`;

    /* TICK SOUND */

    const speed =
      (target - startAngle) *
      Math.pow(2,-10 * t) *
      Math.LN2 *
      10 /
      duration;

    const seg =
      Math.floor(
        (
          (
            currentAngle % 360
          ) + 360
        ) % 360 / SEG_DEG
      );

    if(seg !== lastSeg){

      lastSeg = seg;

      playTick(speed * 1000);

      pointer.style.transform =
        'rotate(14deg) scaleY(1.4)';

      setTimeout(()=>{

        pointer.style.transform = '';

      },60);

    }

    if(t < 1){

      requestAnimationFrame(
        animate
      );

    } else {

      /* FORCE FINAL PERFECT POSITION */

      currentAngle =
        target;

      wheel.style.transform =
        `rotate(${currentAngle}deg)`;

      isSpinning = false;

      outer.classList.remove(
        'is-spinning'
      );

      showResult(name);

    }

  }

  requestAnimationFrame(
    animate
  );

}

/* =========================================
   RESULT MODAL
========================================= */

function showResult(name){

  const msg =
    DOA_MSGS[
      Math.floor(
        Math.random() *
        DOA_MSGS.length
      )
    ];

  document.getElementById(
    'modalName'
  ).textContent =
    `প্রিয় ${name} — আপনার জন্য...`;

  document.getElementById(
    'modalMessage'
  ).textContent = msg;

  const modal =
    document.getElementById(
      'resultModal'
    );

  const overlay =
    document.getElementById(
      'modalOverlay'
    );

  overlay.style.display =
    'block';

  modal.style.display =
    'block';

  setTimeout(()=>{

    modal.classList.add('show');

  },20);

  playChime();

  setTimeout(()=>{

    confetti({
      particleCount:70,
      spread:75,
      colors:[
        '#f5c842',
        '#0d9b6e',
        '#ffe680'
      ],
      origin:{y:0.6}
    });

  },100);

  document.getElementById(
    'spinBtn'
  ).disabled = false;

}

function closeModal(){

  const modal =
    document.getElementById(
      'resultModal'
    );

  modal.classList.remove(
    'show'
  );

  setTimeout(()=>{

    modal.style.display = 'none';

    document.getElementById(
      'modalOverlay'
    ).style.display = 'none';

  },350);

}

/* =========================================
   SHARE
========================================= */

function shareResult(){

  const text =
`🌙 ঈদ সালামি স্পিনার!

আমি দোয়া পেয়েছি 🤲

ঈদ মোবারক! ✨`;

  if(navigator.share){

    navigator.share({
      title:'ঈদ সালামি স্পিনার',
      text
    });

  } else {

    navigator.clipboard.writeText(
      text
    );

  }

}

/* =========================================
   INPUT SHAKE
========================================= */

function shakeInput(){

  const input =
    document.getElementById(
      'nameInput'
    );

  input.classList.add('error');

  setTimeout(()=>{

    input.classList.remove(
      'error'
    );

  },1200);

}

/* =========================================
   KEYBOARD
========================================= */

document.addEventListener(
  'keydown',
  e=>{

    if(e.key === 'Escape'){

      closeModal();

    }

    if(
      e.key === 'Enter' &&
      !isSpinning
    ){

      spinWheel();

    }

  }
);
