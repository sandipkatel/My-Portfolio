// Hero background: cross-fades through assets/hero1.mp4 ... hero5.mp4 in a shuffled order.
// If no clip loads, the animated canvas fallback stays visible.
(function () {
  const hero = document.getElementById("top");
  const [vidA, vidB] = hero.querySelectorAll(".hero-video");
  const canvas = hero.querySelector(".hero-canvas");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const CLIPS = [1, 2, 3, 4, 5, 6].map((n) => `assets/hero${n}.mp4`);
  const FADE_MS = 1200;      // cross-fade length
  const MAX_SECONDS = 10;    // longest a clip plays before fading to the next

  // New random order on every visit, each clip once per cycle
  const order = CLIPS.map((f) => [Math.random(), f]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);

  const isPhone = matchMedia("(max-width: 800px)").matches;
  if (isPhone) { if (vidA) vidA.remove(); if (vidB) vidB.remove(); }   // never download the clips on phones
  else if (vidA && vidB) initVideo();

  function initVideo() {
    let front = vidA, back = vidB, idx = 0, swapping = false;
    const load = (v, i) => { v.dataset.bad = ""; v.src = order[i % order.length]; v.load(); };
    const show = (v) => {
      hero.classList.add("has-video");
      v.classList.add("on");
      if (!reduce) v.play().catch(() => {});
    };

    [vidA, vidB].forEach((v) => {
      v.muted = true;
      v.addEventListener("error", () => { v.dataset.bad = "1"; });
      v.addEventListener("timeupdate", () => {
        if (v !== front || !v.duration) return;
        const left = v.duration - v.currentTime;
        if (left < FADE_MS / 1000 + 0.1 || v.currentTime >= MAX_SECONDS) swap();
      });
      v.addEventListener("ended", () => { if (v === front) swap(); });
    });

    function swap() {
      if (swapping || reduce) return;
      if (back.dataset.bad) { idx++; load(back, idx + 1); return; }   // skip a missing clip
      swapping = true;
      const out = front, incoming = back;
      incoming.currentTime = 0;
      show(incoming);
      out.classList.remove("on");
      setTimeout(() => {
        out.pause();
        idx++;
        front = incoming;
        back = out;
        load(back, idx + 1);     // preload the next clip while this one plays
        swapping = false;
      }, FADE_MS);
    }

    load(front, 0);
    load(back, 1);
    front.addEventListener("loadeddata", () => show(front), { once: true });

    // Save battery: pause while the hero is off screen
    new IntersectionObserver(([e]) => {
      if (reduce) return;
      e.isIntersecting ? front.play().catch(() => {}) : front.pause();
    }).observe(hero);
  }

  // Fallback: slow drifting shapes and lines, drawn in the theme's ink colour
  const ctx = canvas.getContext("2d");
  const W = (canvas.width = 480), H = (canvas.height = 270);
  const blobs = [0, 1, 2, 3, 4, 5].map((i) => ({
    sx: 0.12 + i * 0.045, sy: 0.1 + i * 0.037, p: i * 1.9, r: 60 + i * 16,
  }));

  function draw(t) {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = ctx.strokeStyle = "currentColor";
    blobs.forEach((b) => {
      const x = W * (0.5 + 0.42 * Math.sin(t * b.sx + b.p));
      const y = H * (0.5 + 0.38 * Math.cos(t * b.sy + b.p * 1.7));
      for (let k = 0; k < 12; k++) {
        ctx.globalAlpha = 0.022;
        ctx.beginPath();
        ctx.arc(x, y, b.r * (1 - k / 12), 0, 7);
        ctx.fill();
      }
    });
    ctx.globalAlpha = 0.14;
    for (let i = 0; i < 14; i++) {
      ctx.beginPath();
      for (let x = 0; x <= W; x += 16) {
        const y = (H * i) / 14 + Math.sin(x / 70 + t * 0.5 + i) * 10;
        x ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
      }
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  function frame(ms) {
    draw(ms / 1000);
    if (!reduce && !hero.classList.contains("has-video")) requestAnimationFrame(frame);
  }
  reduce ? draw(3) : requestAnimationFrame(frame);
})();