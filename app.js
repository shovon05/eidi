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

/* =========================================
   LANGUAGE SYSTEM
========================================= */

let currentLang = 'bn';

const TEXTS = {

  bn: {

    badge:
      'Eid Salami Spinner',

    title:
      'ঈদ মোবারক!',

    subtitle:
      'আপনার জন্য রইল ভালোবাসা ও দোয়া ✨',

    input:
      'আপনার নাম লিখুন 🌙',

    placeholder:
      'নাম দিন এখানে...',

    spin:
      'SPIN',

    modal:
      'আপনার সালামি!',

    doaLabel:
      'দোয়া 🌙',

    share:
      'SHARE',

    ameen:
      'আমীন',

    footer:
      'Made with 🤍 by',

    modalPrefix:
      'প্রিয়',

    modalSuffix:
      '— আপনার জন্য রইল...',

    shareText:
`🌙 ঈদ সালামি স্পিনার!

আমি সুন্দর একটি দোয়া পেয়েছি 🤲

ঈদ মোবারক! ✨`,

    doa: [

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
      "আল্লাহ আপনার দুঃখগুলো ক্ষমা করে দিন। 💚",
      "আপনার প্রতিটি দিন হোক বরকতময়। ✨",
      "দোয়ার চেয়ে সুন্দর উপহার আর কিছু নেই। 🤍",
      "আল্লাহ আপনার রিজিক ও সুখ বাড়িয়ে দিন। 🌸",
      "আপনার জীবনে নেমে আসুক চাঁদের মতো প্রশান্তি। 🌙",
      "হাসি, সুখ আর শান্তিতে কাটুক আপনার দিনগুলো। 💫",
      "আল্লাহ আপনাকে সর্বদা হেফাজতে রাখুন। 🤲",
      "আপনার হৃদয় ভরে উঠুক ঈদের আনন্দে। ✨",
      "আপনার জন্য রইল অন্তরের গভীর দোয়া। 💚",
      "আল্লাহ আপনার পরিবারকে সুখে রাখুন। 🌸",
      "প্রতিটি সকাল হোক আপনার জন্য রহমতের বার্তা। 🌙",
      "আপনার জীবনের প্রতিটি অধ্যায় সুন্দর হোক। ✨",
      "ভালোবাসা, শান্তি ও বরকতে ভরে উঠুক আপনার জীবন। 🤍",
      "আল্লাহ আপনাকে নেক পথে অটল রাখুন। 🤲",
      "আপনার মন থেকে সব কষ্ট দূর হয়ে যাক। 💫",
      "ঈদের খুশি আপনার জীবনে দীর্ঘস্থায়ী হোক। 🌟",
      "আপনার জন্য রইল চাঁদের আলোয় ভরা শুভেচ্ছা। 🌙",
      "আল্লাহ আপনার মুখে সবসময় হাসি রাখুন। 💚"

    ]

  },

  en: {

    badge:
      'Eid Salami Spinner',

    title:
      'Eid Mubarak!',

    subtitle:
      'Sending love, blessings & duas ✨',

    input:
      'Enter your name 🌙',

    placeholder:
      'Type your name here...',

    spin:
      'SPIN',

    modal:
      'Your Salami!',

    doaLabel:
      'Doa 🌙',

    share:
      'SHARE',

    ameen:
      'AMEEN',

    footer:
      'Made with 🤍 by',

    modalPrefix:
      'Dear',

    modalSuffix:
      '— this doa is for you...',

    shareText:
`🌙 Eid Salami Spinner!

I received a beautiful doa 🤲

Eid Mubarak! ✨`,

    doa: [

      "May Allah fill your life with happiness and peace. 🤲",
      "Sending heartfelt duas your way. 🌙",
      "A sincere prayer is more valuable than money. ✨",
      "May Allah grant you goodness in this life and the next. 💚",
      "May your life be filled with barakah and light. 🌟",
      "May peace and mercy surround your heart always. 🌸",
      "May your home be filled with smiles and blessings. ✨",
      "Wishing you endless happiness this Eid. 🤍",
      "May Allah guide and protect you at every step. 🌙",
      "May your days shine with joy and serenity. 🤲",
      "May your future be bright with hope and success. 💫",
      "May Allah ease every hardship in your life. 🌟",
      "A beautiful dua is the greatest gift of all. 💚",
      "May your heart always stay close to peace and faith. ✨",
      "Wishing you warmth, kindness, and endless blessings. 🤍",
      "May your soul find comfort and tranquility. 🌸",
      "May Allah keep you smiling through every season. 🌙",
      "May your life overflow with mercy and barakah. 💫",
      "May your dreams be blessed with goodness and light. 🤲",
      "Wishing you a beautiful Eid full of unforgettable moments. ✨",
      "May Allah protect you and your loved ones always. 💚",
      "May happiness stay with you wherever you go. 🌟",
      "May your heart bloom with gratitude and joy. 🌸",
      "May Allah shower your life with endless rahmah. 🌙",
      "Wishing you comfort, success, and inner peace. ✨",
      "May your journey through life be filled with blessings. 🤍",
      "May every sunrise bring hope and happiness to you. 🤲",
      "May your heart stay light and your soul stay peaceful. 💫",
      "May Allah accept all your sincere prayers. 🌟",
      "Wishing you love, laughter, and beautiful memories this Eid. 💚"

    ]

  }

};

let currentAngle = 0;
let isSpinning = false;

/* =========================================
   UPDATE LANGUAGE
========================================= */

function updateLanguage(){

  const t = TEXTS[currentLang];

  document.documentElement.lang =
    currentLang;

  document.getElementById(
    'badgeText'
  ).textContent = t.badge;

  document.getElementById(
    'mainTitle'
  ).textContent = t.title;

  document.getElementById(
    'subtitle'
  ).textContent = t.subtitle;

  document.getElementById(
    'inputLabel'
  ).textContent = t.input;

  document.getElementById(
    'nameInput'
  ).placeholder = t.placeholder;

  document.getElementById(
    'spinBtn'
  ).textContent = t.spin;

  document.getElementById(
    'modalTitle'
  ).textContent = t.modal;

  document.getElementById(
    'modalDoaText'
  ).textContent = t.doaLabel;

  document.getElementById(
    'btnShare'
  ).textContent = t.share;

  document.getElementById(
    'ameenBtn'
  ).textContent = t.ameen;

  document.getElementById(
    'footerText'
  ).textContent = t.footer;

  document.getElementById(
    'langToggle'
  ).textContent =
    currentLang === 'bn'
    ? 'English'
    : 'বাংলা';

}

/* =========================================
   LANGUAGE TOGGLE
========================================= */

document.getElementById(
  'langToggle'
).addEventListener(
  'click',
  ()=>{

    currentLang =
      currentLang === 'bn'
      ? 'en'
      : 'bn';

    updateLanguage();

  }
);

/* =========================================
   AUDIO
========================================= */

let audioCtx = null;

function getAudio(){

  if(!audioCtx){

    audioCtx = new (
      window.AudioContext ||
      window.webkitAudioContext
    )();

  }

  return audioCtx;

}

function playTick(){

  try{

    const ac = getAudio();

    const osc =
      ac.createOscillator();

    const gain =
      ac.createGain();

    osc.connect(gain);

    gain.connect(ac.destination);

    osc.frequency.value = 550;

    gain.gain.setValueAtTime(
      0.08,
      ac.currentTime
    );

    gain.gain.exponentialRampToValueAtTime(
      0.001,
      ac.currentTime + 0.05
    );

    osc.start();

    osc.stop(
      ac.currentTime + 0.05
    );

  }catch(e){}

}

function playChime(){

  try{

    const ac = getAudio();

    [523,659,784].forEach(
      (freq,i)=>{

        const osc =
          ac.createOscillator();

        const gain =
          ac.createGain();

        osc.connect(gain);

        gain.connect(ac.destination);

        osc.frequency.value =
          freq;

        const t =
          ac.currentTime +
          i * 0.12;

        gain.gain.setValueAtTime(
          0,
          t
        );

        gain.gain.linearRampToValueAtTime(
          0.1,
          t + 0.03
        );

        gain.gain.exponentialRampToValueAtTime(
          0.001,
          t + 0.4
        );

        osc.start(t);

        osc.stop(t + 0.45);

      }
    );

  }catch(e){}

}

/* =========================================
   DRAW WHEEL
========================================= */

function drawWheel(){

  const canvas =
    document.getElementById(
      'wheel'
    );

  const size =
    canvas.parentElement.clientWidth;

  canvas.width = size;
  canvas.height = size;

  const ctx =
    canvas.getContext('2d');

  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2;

  const seg =
    (Math.PI * 2) / SEG_COUNT;

  SEGMENTS.forEach(
    (label,i)=>{

      const start =
        i * seg - Math.PI / 2;

      const end =
        start + seg;

      const [c1,c2] =
        COLORS[i];

      const grad =
        ctx.createLinearGradient(
          0,
          0,
          size,
          size
        );

      grad.addColorStop(0,c1);
      grad.addColorStop(1,c2);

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

      ctx.save();

      ctx.translate(cx,cy);

      ctx.rotate(start + seg / 2);

      ctx.textAlign = 'right';

      ctx.fillStyle = '#fff';

      ctx.font =
        `bold ${size * 0.06}px sans-serif`;

      ctx.fillText(
        label,
        r * 0.82,
        10
      );

      ctx.restore();

    }
  );

}

drawWheel();

/* =========================================
   SPIN
========================================= */

function easeOutExpo(t){

  return t >= 1
    ? 1
    : 1 - Math.pow(2,-10 * t);

}

function spinWheel(){

  if(isSpinning) return;

  const input =
    document.getElementById(
      'nameInput'
    );

  const name =
    input.value.trim();

  if(!name){

    shakeInput();

    return;

  }

  isSpinning = true;

  const wheel =
    document.getElementById(
      'wheel'
    );

  const outer =
    document.getElementById(
      'wheelOuter'
    );

  const button =
    document.getElementById(
      'spinBtn'
    );

  button.disabled = true;

  outer.classList.add(
    'is-spinning'
  );

  const doaAngle =
    360 -
    (DOA_INDEX * SEG_DEG) -
    (SEG_DEG / 2);

  const target =
    currentAngle +
    (6 * 360) +
    doaAngle +
    ((Math.random()*10)-5);

  const start =
    currentAngle;

  const duration = 5200;

  let startTime = null;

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
      start +
      (target - start) * eased;

    wheel.style.transform =
      `rotate(${currentAngle}deg)`;

    playTick();

    if(t < 1){

      requestAnimationFrame(
        animate
      );

    }else{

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
   RESULT
========================================= */

function showResult(name){

  const t =
    TEXTS[currentLang];

  const msg =
    t.doa[
      Math.floor(
        Math.random() *
        t.doa.length
      )
    ];

  document.getElementById(
    'modalName'
  ).textContent =
    `${t.modalPrefix} ${name} ${t.modalSuffix}`;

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

    modal.classList.add(
      'show'
    );

  },20);

  playChime();

  confetti({

    particleCount:80,
    spread:70,

    colors:[
      '#f5c842',
      '#16c98e',
      '#ffffff'
    ]

  });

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

    modal.style.display =
      'none';

    document.getElementById(
      'modalOverlay'
    ).style.display =
      'none';

  },300);

}

/* =========================================
   SHARE
========================================= */

function shareResult(){

  const text =
    TEXTS[currentLang]
    .shareText;

  if(navigator.share){

    navigator.share({

      title:
        'Eid Salami Spinner',

      text

    });

  }else{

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

  input.classList.add(
    'error'
  );

  setTimeout(()=>{

    input.classList.remove(
      'error'
    );

  },700);

}

/* =========================================
   KEYBOARD
========================================= */

document.addEventListener(
  'keydown',
  e=>{

    if(
      e.key === 'Enter' &&
      !isSpinning
    ){

      spinWheel();

    }

    if(
      e.key === 'Escape'
    ){

      closeModal();

    }

  }
);

/* =========================================
   INIT
========================================= */

updateLanguage();
