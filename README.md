# bolly — Frontend Development Assignment

A recreation of the **bolly "Knock Out Flakes"** landing page, built with an interactive
3D shampoo bottle that rotates on drag (desktop) and swipe/touch (mobile).


## live link https://bolly-3d-landing-page.vercel.app/

## image <img width="1915" height="925" alt="image" src="https://github.com/user-attachments/assets/6d30ac48-bc40-4689-8eaf-297af14e9d4e" />



**Screen recording:** https://drive.google.com/file/d/1HJKqaIUGk8FHjeqVpnL5gwVEQpeQ2Qom/view?usp=drive_link
---


## What's in this repo

| File | Purpose |
|---|---|
| `index.html` | Page markup — nav, hero copy, 3D canvas mount point |
| `style.css` | All visual styling, responsive down to 320px |
| `script.js` | Three.js scene — builds the bottle from primitives and handles drag/touch rotation |

This is the plain HTML/CSS/JS source for the design. It was then integrated into
WordPress using **Elementor's HTML widget**, with `style.css` added via
Appearance → Customize → Additional CSS, and `script.js` (plus the Three.js CDN
script) loaded via a header/footer code plugin. The raw files here are included so
the implementation is easy to review directly, independent of the WordPress setup.

---

## Features

- **Interactive 3D bottle** — built procedurally with Three.js (no external 3D model
  file), with a canvas-generated label texture. Drag with the mouse on desktop, or
  swipe with a finger on mobile, to rotate it. Auto-rotates gently when idle.
- **Fully responsive** — tested at desktop, tablet, and down to 320px mobile width
  with no layout breaks, overlaps, or horizontal scrolling.
- **No build step** — plain HTML/CSS/JS, loads Three.js from a CDN, so it runs by
  just opening `index.html` in a browser.

---

## Running it locally

No installation needed — it's a static page.

```bash
# from this folder
python3 -m http.server 8000
# then open http://localhost:8000 in your browser
```

Or just double-click `index.html` to open it directly in a browser.

---

## Tech stack

- HTML5 / CSS3 (custom properties, CSS Grid, clamp()-based fluid type)
- Vanilla JavaScript
- [Three.js](https://threejs.org/) (r128) for the 3D bottle
- Google Fonts — Archivo Black (display), Plus Jakarta Sans (body)
- WordPress + Elementor (for the final published version)

---

## Notes

This was my first time building with WordPress and Elementor. I built and tested
the frontend independently first, then integrated it into Elementor using the HTML
widget and custom code panels.

---

## Author

Anand Jha
