/* Portfolio interactions:
   1. Draw the hero oscilloscope traces (real amplifier measurement: 170 mVpk in, 5.5 Vpk out).
   2. Reveal-on-scroll for sections.
*/

(function () {
  "use strict";

  /* ---------- 1. Scope traces ---------- */
  const W = 800, H = 240, MID = H / 2;
  const CYCLES = 4;                 // periods across the screen
  const AMP_IN = 9;                 // CH1: small input trace
  const AMP_OUT = 86;               // CH2: amplified output (~x9.5 visual, clipped for composition)

  function sinePath(amDuring, phase) {
    const pts = [];
    const N = 240;
    for (let i = 0; i <= N; i++) {
      const x = (i / N) * W;
      const y = MID - amDuring * Math.sin((i / N) * CYCLES * 2 * Math.PI + phase);
      pts.push((i === 0 ? "M" : "L") + x.toFixed(1) + " " + y.toFixed(1));
    }
    return pts.join(" ");
  }

  const traceIn = document.getElementById("traceIn");
  const traceOut = document.getElementById("traceOut");
  if (traceIn && traceOut) {
    traceIn.setAttribute("d", sinePath(AMP_IN, 0));
    traceOut.setAttribute("d", sinePath(AMP_OUT, 0));

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduced) {
      [traceIn, traceOut].forEach(function (p, idx) {
        const len = p.getTotalLength();
        p.style.strokeDasharray = len;
        p.style.strokeDashoffset = len;
        p.style.transition = "stroke-dashoffset 1.4s ease " + (0.25 + idx * 0.4) + "s";
        requestAnimationFrame(function () {
          requestAnimationFrame(function () { p.style.strokeDashoffset = "0"; });
        });
      });
    }
  }

  /* ---------- 2. Reveal on scroll ---------- */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.08 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }
})();
