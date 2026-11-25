# Portfolio Task Memory

Context file for AI assistants (Claude Code) continuing work on this portfolio. Read this before making changes.

## The task (July 2026)

Emiliano Perez Pellicer (ESE student, Conestoga College, Fall 2026 co-op seeker) asked for a professional, visually appealing portfolio website that an employer can view by just following a link, hosted on GitHub Pages, updatable as new projects are added.

- **Live site:** https://em2704.github.io/
- **Repo:** https://github.com/Em2704/Em2704.github.io (public)
- **GitHub account:** Em2704
- **Local working copy:** `C:\Users\empel\Documents\ESE Semester 6\Projects\portfolio-site\`

## Source material (in the parent folder `ESE Semester 6\Projects\`)

| File | Project | Used for |
|---|---|---|
| `Multimeter Project .pdf` | Analog DC multimeter (F2023, EECE 71345) | Content + schematic render |
| `Logbook Project II.pdf` | SMART Rolling LED Display (W2024, EECE 71355, w/ Rita Yevtushenko) | Content + matrix photos |
| `FINAL REPORT.pdf` + `Audio_ampProject3.mp4` | Class-AB audio amplifier (F2024, EECE 72405, w/ Ryan Pratt) | Content + scope/bench photos + demo video (compressed to 720p) |
| `CMS Project.pptx` (1.6 GB) | Coded Messaging System (F2024) | App screenshot (`ppt/media/image23.png`) |
| `ProjectV_K4L.pptx` + `ProjectV_K4L_FinalReport_EPP_F25.pdf` | K4L AI wildlife tracker (F2025, EECE 73205, w/ N. Kapuka) | Content + device/detection/testing photos |
| `Emiliano Perez Pellicer_Resume_2026.pdf` | Resume | Device summary, skills, experience, DC-motor-PI project |
| `..\Project VI\` (logbooks wk 9–14, `Phase II Individual work/*.pptx`, `Phase3_Individual_Contributions_EPP.pptx`, `Final Code Submission/ese_project_vi-main/`) | Smart elevator, CAN-bus supervisory controller + gesture control (S2026, ESE Project VI, w/ S. Toet, B. Kalezic) | Content; gesture still + demo clip from `assets/videos/emiliano/Unique_Feature _Pt3.mp4` (0–24 s, portrait crop, 360 px, ~1 MB); servo photo from `images/emiliano/Servo_Controller_Switch.jpg`. No final report PDF exists. |
| `Final Presentation Co - Op, CISWP.pptx` | CISWP co-op | Not used visually; CISWP appears in Experience |

## Key design decisions

- **Design language: "the datasheet."** Paper ground `#F7F7F4`, ink `#141B2A`, bench-mat blue `#2154B8` (from the blue ESD mats in his lab photos), LED red `#DA3A2B` (his LED matrix). Archivo (display/body) + IBM Plex Mono (labels, captions, spec tables). Figures framed with hairlines and mono `Fig. N` captions like a real datasheet.
- **Signature element:** hero oscilloscope SVG that draws his *actual measured amplifier result* — yellow 170 mV input trace, green 5.5 V output trace, readout `Av ×31.1`. Generated in `js/main.js`.
- **Projects are reverse-chronological** with term chips (F2025 … F2023) — real course codes as eyebrows.
- All metrics on the site are real numbers from his reports (90% detection confidence, $425 BOM, Av 31.1, 0.48% error, motor constants).
- Phone number deliberately **omitted** from the public page (it's in the downloadable resume PDF).
- Video compressed from 32 MB to 1.9 MB (720p CRF26) for page speed.
- `crop-h` class crops the K4L detection screenshot; `tall` class makes Fig. 1 span two grid rows.

## How to add a new project

See README.md "Adding a new project" — copy an `<article class="proj reveal">` block, put newest at top, keep `Fig. N` numbering sequential, lead bullets with measured results.

## Update history

- **2026-07-03** — Initial build and publish (all 6 projects, skills, experience, contact).
- **2026-11-25** — Added Project VI smart elevator at top (Figs 1–3; later figs renumbered +3). Added `.tall video` CSS rule. Skills: CAN bus, SQL/PHP, OpenCV/MediaPipe.
- **2026-11-25 (later)** — Added website screenshots to Project VI (Fig. 4 dashboard from `videos/Phase-II/MLOM - Website Buttons.mov` @13 s, Fig. 5 CAN/position logs from `CAN Logging.mov` @27.5 s; browser bar cropped out to hide lab IP). Added `.proj-team` credit block (Sean Toet: STM32 floor/car firmware, web styling + login; Besart Kalezic: web floor-request interface, slider GUI). Later figs now 6–15.
