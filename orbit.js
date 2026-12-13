/* ==========================================================================
   Hamdy Yahia — Hero orbit (V9)
   The four pieces of the brand symbol circle the portrait on a tilted plane.
   Near the camera = bigger, brighter and in front of the person;
   far = smaller, dimmer and behind. No dependencies.
   ========================================================================== */
(() => {
  "use strict";
  const stage = document.getElementById("figStage");
  if (!stage) return;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const orbits = [...stage.querySelectorAll(".orbit")].map(el => ({
    el,
    plane: el.querySelector(".orbit-plane"),
    u: parseFloat(el.dataset.cx),
    v: parseFloat(el.dataset.cy),
    front: null
  }));
  const guide = stage.querySelector(".orbit-guide .orbit-plane");
  const SPEED = 14;                        // degrees per second (one full turn is about 26 s)
  let angle = 0, last = performance.now(), visible = true;

  const draw = () => {
    const a = angle * Math.PI / 180, s = Math.sin(a), c = Math.cos(a);
    orbits.forEach(o => {
      o.plane.style.setProperty("--rot", angle.toFixed(2) + "deg");
      const depth = o.u * s + o.v * c;     // greater than 0 means nearer the camera
      const isFront = depth > 0;
      if (isFront !== o.front) { o.front = isFront; o.el.classList.toggle("is-front", isFront); }
      o.el.style.opacity = (0.58 + 0.42 * (depth + 0.75) / 1.5).toFixed(3);
    });
    if (guide) guide.style.setProperty("--rot", (-angle * .5).toFixed(2) + "deg");
  };

  draw();
  if (reduceMotion) return;
  new IntersectionObserver(([en]) => { visible = en.isIntersecting; }, { threshold: 0 }).observe(stage);
  const tick = now => {
    const dt = Math.min(64, now - last) / 1000; last = now;
    if (visible && !document.hidden) { angle = (angle + SPEED * dt) % 360; draw(); }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
})();
