# Emiliano Perez Pellicer — Engineering Portfolio

Personal portfolio website showcasing my Electronic Systems Engineering project work at Conestoga College — from a first-semester analog multimeter to a CAN-bus smart elevator with camera gesture control.

**Live site:** https://em2704.github.io/

## What's inside

| Section | Content |
|---|---|
| Hero | Animated oscilloscope signature drawn from my real audio-amplifier measurement (170 mV in → 5.5 V out, A<sub>v</sub> ×31.1) |
| Projects | Smart elevator (CAN-bus supervisory controller + gesture control) · K4L AI tracking sentry · DC motor PI control · Class-AB audio amplifier · CMS RS-232 messaging · SMART rolling LED display · Analog multimeter |
| Skills | Programming, ECAD/CAD, electronics, embedded & tools |
| Experience | CISWP research assistant, Core Climbing, TECHO México |
| Docs | Downloadable project reports (PDF) and resume in `assets/docs/` |

## Structure

```
index.html          — single-page site (all content)
css/styles.css      — design system ("datasheet" language: paper, hairlines, mono captions)
js/main.js          — scope trace animation + scroll reveals
assets/img/         — project photos extracted from my reports
assets/docs/        — project report PDFs + resume
assets/audio-amp-demo.mp4 — amplifier demo video (720p)
assets/elevator-gesture-demo.mp4 — elevator gesture-control demo (portrait, 24 s)
```

## Adding a new project

1. Add 1–3 photos to `assets/img/` (JPEG, ≤ 1400 px wide, ~100 KB each).
2. (Optional) Add the report PDF to `assets/docs/`.
3. In `index.html`, copy an existing `<article class="proj reveal">` block inside the `#projects` section and edit:
   - `term` chip (e.g. `W2026`) and `course` label
   - title, lede paragraph, bullet points (lead with **measured results**)
   - `tags`, figure `src`/captions (keep the `Fig. N` numbering sequential), and report link
4. New projects go at the **top** of the projects list (newest first).
5. Commit and push — GitHub Pages redeploys automatically in ~1 minute.

```bash
git add .
git commit -m "Add <project name>"
git push
```

## Local preview

Any static server works:

```bash
python -m http.server 8000
# open http://localhost:8000
```

---
© 2026 Emiliano Perez Pellicer. All photos, schematics and measurements are from my own project work.
