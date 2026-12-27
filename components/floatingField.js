/**
 * Dark "floating field" from the reference: white dots and soft dark tiles drifting slowly,
 * plus one small shape per pillar in Towson colours. Plain canvas 2D, no dependencies.
 * Depth-based parallax on mouse move and on scroll (call setScroll with 0..1).
 * `quiet` = { x, y, rx, ry } in 0..1 of the canvas: shapes fade out there, so text on top stays readable.
 */

const rand = (n) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

export function createFloatingField(canvas, { colours = [], still = false, autoplay = true, quiet = null } = {}) {
  const ctx = canvas.getContext("2d");
  let W = 0, H = 0, dpr = 1, items = [];
  const pointer = { x: 0, y: 0, sx: 0, sy: 0 };
  let scroll = 0, sscroll = 0;

  function build() {
    const area = (W * H) / (1440 * 860);
    const dots = Math.round(22 * Math.max(0.55, area));
    const tiles = Math.round(46 * Math.max(0.55, area));
    const unit = Math.min(W, 1440) / 1440;
    items = [];
    for (let i = 0; i < tiles; i++) {
      const depth = 0.3 + rand(i + 1) * 0.7;
      items.push({
        type: "tile",
        x: rand(i + 2) * W,
        y: rand(i + 3) * H,
        size: (28 + rand(i + 4) * 70) * unit * (0.6 + depth * 0.6),
        rot: rand(i + 5) < 0.55 ? 0 : (rand(i + 6) - 0.5) * 1.2,
        spin: (rand(i + 7) - 0.5) * 0.08,
        shade: 30 + Math.round(rand(i + 8) * 22),
        alpha: 0.35 + depth * 0.45,
        vx: (rand(i + 9) - 0.5) * 6,
        vy: -4 - rand(i + 10) * 8,
        depth,
      });
    }
    for (let i = 0; i < dots; i++) {
      const depth = 0.5 + rand(i + 101) * 0.5;
      items.push({
        type: "dot",
        x: rand(i + 102) * W,
        y: rand(i + 103) * H,
        size: (26 + rand(i + 104) * 18) * unit * depth,
        vx: (rand(i + 105) - 0.5) * 8,
        vy: -6 - rand(i + 106) * 10,
        depth,
      });
    }
    // one small accent per pillar: circle, tile, diamond
    colours.forEach((c, i) => {
      items.push({
        type: "pillar",
        kind: i,
        colour: c,
        x: (0.18 + i * 0.32 + rand(i + 201) * 0.1) * W,
        y: (0.2 + rand(i + 202) * 0.6) * H,
        size: 22 * Math.max(0.7, unit),
        vx: (rand(i + 203) - 0.5) * 6,
        vy: -5 - rand(i + 204) * 6,
        spin: 0.15,
        depth: 0.9,
      });
    });
  }

  function resize() {
    const r = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = Math.max(1, r.width);
    H = Math.max(1, r.height);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    build();
    renderAt(last);
  }

  const wrap = (v, max, pad) => ((((v + pad) % (max + pad * 2)) + max + pad * 2) % (max + pad * 2)) - pad;

  let last = 0;
  function renderAt(t) {
    last = t;
    const time = still ? 0 : t;
    pointer.sx += (pointer.x - pointer.sx) * 0.05;
    pointer.sy += (pointer.y - pointer.sy) * 0.05;
    sscroll += (scroll - sscroll) * 0.1;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);

    // tiles first, then pillar accents, then dots on top
    for (const pass of ["tile", "pillar", "dot"]) {
      for (const it of items) {
        if (it.type !== pass) continue;
        const pad = it.size * 1.5;
        const px = -pointer.sx * 40 * it.depth;
        const py = -pointer.sy * 30 * it.depth - sscroll * 220 * it.depth;
        const x = wrap(it.x + it.vx * time + px, W, pad);
        const y = wrap(it.y + it.vy * time + py, H, pad);
        let fade = 1;
        if (quiet) {
          const qx = (x / W - quiet.x) / quiet.rx, qy = (y / H - quiet.y) / quiet.ry;
          fade = Math.min(1, Math.max(0, (Math.hypot(qx, qy) - 0.75) / 0.5));
          if (fade <= 0) continue;
        }
        ctx.save();
        ctx.translate(x, y);
        ctx.globalAlpha = fade;
        if (it.type === "tile") {
          ctx.rotate(it.rot + it.spin * time);
          ctx.globalAlpha = it.alpha * fade;
          ctx.fillStyle = `rgb(${it.shade},${it.shade},${it.shade})`;
          ctx.fillRect(-it.size / 2, -it.size / 2, it.size, it.size);
        } else if (it.type === "dot") {
          ctx.fillStyle = "#F7F4EF";
          ctx.beginPath();
          ctx.arc(0, 0, it.size / 2, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = it.colour;
          ctx.rotate(it.kind === 2 ? Math.PI / 4 + it.spin * time : it.spin * time * 0.3);
          const s = it.kind === 2 ? it.size * 0.75 : it.size;
          if (it.kind === 0) {
            ctx.beginPath();
            ctx.arc(0, 0, s / 2, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.beginPath();
            ctx.roundRect(-s / 2, -s / 2, s, s, s * (it.kind === 1 ? 0.24 : 0.16));
            ctx.fill();
          }
        }
        ctx.restore();
      }
    }
  }

  let raf = 0, start = 0, visible = true;
  const loop = (now) => {
    if (!start) start = now;
    if (visible && !document.hidden) renderAt((now - start) / 1000);
    raf = requestAnimationFrame(loop);
  };
  const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
  io.observe(canvas);
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);

  const host = canvas.parentElement || canvas;
  const onMove = (e) => {
    if (e.pointerType !== "mouse") return;
    const r = host.getBoundingClientRect();
    pointer.x = (e.clientX - r.left) / r.width - 0.5;
    pointer.y = (e.clientY - r.top) / r.height - 0.5;
  };
  host.addEventListener("pointermove", onMove);

  resize();
  if (!still && autoplay) raf = requestAnimationFrame(loop);

  return {
    renderAt,
    setScroll(v) {
      scroll = still ? 0 : v;
    },
    destroy() {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      host.removeEventListener("pointermove", onMove);
    },
  };
}
