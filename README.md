# 🌙 Eid Salami Spinner

A festive, Islamic-themed **Eid Salami Spinner** built with pure HTML5, CSS3, and Vanilla JavaScript.

Enter your name, spin the emerald-and-gold wheel of Salami amounts (`৳২০` – `৳১০০০`), and enjoy the playful plot twist: the wheel **always** lands on **দোয়া (DOA)** — delivering a personalized, heartfelt Eid prayer instead of cash 🤲✨

---

## ✨ Features

- 🎡 **Smooth Anti-Strobe Spinning Wheel** — High-DPI Canvas 2D wheel with radial slice lighting, brass rim pegs, downward jewel pointer with peg-flick physics, and quartic ease-out animation so every amount spins clearly without stroboscopic freezing
- 🎯 **Guaranteed DOA Landing** — Modular angle math ensures every consecutive spin (1st, 2nd, or 20th) lands cleanly inside the `দোয়া` / `DOA` slice
- 🌐 **Full Bilingual Support (`বাংলা` / `English`)** — Instant language switching with preference saved in `localStorage`
- 🔊 **Interactive Web Audio Effects** — Synthesized peg tick sounds synced to slice boundaries + celebratory chime on reveal, with a Sound/Mute toggle
- 🌌 **Animated Starry Night Background** — Twinkling starfield canvas + subtle Islamic geometric lattice & emerald-gold glows (respects `prefers-reduced-motion`)
- 🎆 **Confetti & Shareable Personalized Doa Card** — Celebratory confetti burst, rotating Arabic blessings, non-repeating Doa selection, native Web Share API + clipboard copy toast notification
- ♿ **Accessible & Responsive** — Semantic landmarks, ARIA dialog/alerts, keyboard navigation (`Enter` to spin, `Escape` to close), and responsive mobile-first layout
- 🧪 **Zero-Dependency Unit Tests** — Tested with Node's built-in `node:test` runner

---

## 🚀 Live Demo

👉 https://shovon05.github.io/eidi/

---

## 🛠️ Built With

- **HTML5** (Semantic markup & accessible modal dialog)
- **CSS3** (Custom properties, Islamic geometric pattern, glassmorphism, responsive layout)
- **Vanilla JavaScript** (Canvas 2D HiDPI rendering, Web Audio API, `requestAnimationFrame`)
- **[canvas-confetti](https://www.npmjs.com/package/canvas-confetti)** (Celebratory confetti burst)
- **Node.js `node:test`** (Unit & mocked DOM/Canvas integration tests)

---

## 📂 Project Structure

```text
eidi/
├── index.html          # Semantic page markup, SVG pointer, & result modal
├── style.css           # Emerald & gold UI theme, animations, & responsive styles
├── app.js              # Wheel math, HiDPI canvas renderer, Web Audio, & controller
├── package.json        # Test script configuration
├── tests/
│   └── app.test.js     # Unit & integration tests for wheel math, i18n, & DOM
└── README.md           # Project documentation
```

---

## 🎯 How to Run Locally

1. Clone the repository:

```bash
git clone https://github.com/shovon05/eidi.git
cd eidi
```

2. Open `index.html` directly in your browser, or serve locally:

```bash
npx serve .
# or
python3 -m http.server 8080
```

---

## 🧪 Running Unit Tests

Requires Node.js v18+ (no `npm install` needed):

```bash
npm test
```

---

## 🌙 Example Doa Messages

- *"আল্লাহ আপনার জীবন সুখময় করুন। আমীন। 🤲"*
- *"দোয়া তো অমূল্য — টাকায় কি সব কেনা যায়? ✨"*
- *"May Allah grant you goodness in this life and the next. 💚"*

---

## 🤍 Author

Made with love by **Shovon** — [@shovon05](https://github.com/shovon05)

---

## 📜 License

Open source and free to use under the MIT License.
