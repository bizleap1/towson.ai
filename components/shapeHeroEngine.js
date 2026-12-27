/**
 * Flat shape animation for the Towson.AI hero (no dependencies).
 *
 * Loop, modelled on the flat "shapes" reference:
 *   1. loose grid: mixed charcoal circles, tiles and diamonds (loose ideas)
 *   2. neat grid: every shape takes the form and colour of its pillar
 *        Mensen = rose circles, Processen = amber tiles, Data en AI = blue diamonds
 *   3. ring: the three pillars lock together as three arcs around one core (one system)
 *   ...and back to 1.
 * Every shape is an SVG <rect>: corner radius turns a tile into a circle, a 45° turn makes a diamond.
 */

const NS = "http://www.w3.org/2000/svg";
const CELL = 88;

// o = circle, s = tile, v = diamond, B = big circle (2x2, becomes the core), b = cell taken by B, d = small dot
const LOOSE = ["....ov", "osvoo.", "Bbsod.", "bbovo.", "osooo.", "o.s..v"];
const EXTRA_DOTS = [[-262, 18], [198, -168], [118, 262], [-36, 300], [262, 214]];
const KINDS = {
  circle: { round: 0.5, rot: 0, scale: 1 },
  tile: { round: 0.24, rot: 0, scale: 0.94 },
  diamond: { round: 0.16, rot: 45, scale: 0.72 },
};
const PILLAR_KIND = ["circle", "tile", "diamond"];

const PHASES = [
  { hold: 1.9, move: 1.3 }, // loose -> grid
  { hold: 1.5, move: 1.4 }, // grid -> ring
  { hold: 2.6, move: 1.4 }, // ring -> loose
];
const CYCLE = PHASES.reduce((a, p) => a + p.hold + p.move, 0);

const clamp = (v) => Math.min(1, Math.max(0, v));
const lerp = (a, b, t) => a + (b - a) * t;
const ease = (t) => (t < 0.5 ? 16 * t ** 5 : 1 - Math.pow(-2 * t + 2, 5) / 2); // quint in-out: snappy, like the reference
const rand = (n) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mixRGB = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));
const css = (c) => `rgb(${c.map((v) => Math.round(v)).join(",")})`;

function buildShapes() {
  const shapes = [];
  const rows = LOOSE.length;
  const cols = LOOSE[0].length;
  LOOSE.forEach((row, r) =>
    [...row].forEach((ch, c) => {
      if (ch === "." || ch === "b") return;
      const big = ch === "B";
      const dot = ch === "d";
      shapes.push({
        big,
        dot,
        looseKind: ch === "s" ? "tile" : ch === "v" ? "diamond" : "circle",
        x: (c - (cols - 1) / 2 + (big ? 0.5 : 0)) * CELL,
        y: (r - (rows - 1) / 2 + (big ? 0.5 : 0)) * CELL,
        size: big ? CELL * 1.92 : dot ? 22 : CELL * 0.92,
      });
    })
  );
  EXTRA_DOTS.forEach(([x, y]) => shapes.push({ dot: true, looseKind: "circle", x, y, size: 18 + rand(x) * 14 }));

  // Pillars come in three calm regions (by angle around the centre). The neat grid and the ring
  // use the same order, so each pillar stays together: three wedges in the grid, three arcs on the ring.
  const angle = (x, y) => (Math.atan2(y, x) + Math.PI * 2.5) % (Math.PI * 2);
  shapes.forEach((s, i) => (s.seed = rand(i + 11)));
  const normal = shapes.filter((s) => !s.big && !s.dot).sort((a, b) => angle(a.x, a.y) - angle(b.x, b.y));
  normal.forEach((s, i) => (s.pillar = Math.floor((i * 3) / normal.length)));

  const big = shapes.find((s) => s.big);
  big.grid = 9; // the light circle sits at row 2, col 1 of the neat grid
  const slots = [...Array(16).keys()]
    .filter((g) => g !== 9)
    .sort((a, b) => angle((a % 4) - 1.5, Math.floor(a / 4) - 1.5) - angle((b % 4) - 1.5, Math.floor(b / 4) - 1.5));
  // 15 shapes go into the grid, spread evenly so all three pillars appear
  slots.forEach((slot, i) => (normal[Math.round((i * (normal.length - 1)) / (slots.length - 1))].grid = slot));
  normal.forEach((s, i) => (s.ring = i));
  return { shapes, ringCount: normal.length };
}

export function createShapeHero(
  svg,
  { colours, ink = "#1A1A1A", core = "#F1DEE2", labels = [], onFrame, still = false, autoplay = true }
) {
  const palette = colours.map(hex);
  const inkRGB = hex(ink);
  const coreRGB = hex(core);
  const { shapes, ringCount } = buildShapes();

  svg.setAttribute("viewBox", "-320 -320 640 640");
  svg.style.overflow = "visible";
  const layer = document.createElementNS(NS, "g");
  svg.appendChild(layer);
  // the core is drawn first so the ring sits on top of it
  shapes.sort((a, b) => (b.big ? 1 : 0) - (a.big ? 1 : 0));
  shapes.forEach((s) => {
    s.el = document.createElementNS(NS, "rect");
    layer.appendChild(s.el);
  });
  const text = document.createElementNS(NS, "g");
  text.setAttribute("text-anchor", "middle");
  text.setAttribute("font-family", "inherit");
  labels.forEach((label, i) => {
    const t = document.createElementNS(NS, "text");
    t.textContent = label;
    t.setAttribute("y", (i - (labels.length - 1) / 2) * 46 + 12);
    t.setAttribute("font-size", "36");
    t.setAttribute("font-weight", "500");
    t.setAttribute("letter-spacing", "-0.5");
    t.setAttribute("fill", colours[i % colours.length]);
    text.appendChild(t);
  });
  svg.appendChild(text);

  const pointer = { x: 0, y: 0, on: 0, son: 0, sx: 0, sy: 0 };
  const hidden = { size: 0, opacity: 0 };

  // state functions: where and what each shape is at time t
  const states = [
    (s, t) => ({
      x: s.x + (s.dot ? Math.sin(t * 0.9 + s.seed * 9) * 6 : 0),
      y: s.y + (s.dot ? Math.cos(t * 0.8 + s.seed * 7) * 6 : 0),
      size: s.size,
      kind: KINDS[s.looseKind],
      colour: 0, // 0 = charcoal, 1 = pillar colour
      tint: 0, // 1 = light core colour
      opacity: 1,
    }),
    (s) => {
      if (s.grid == null) return { x: s.x * 0.55, y: s.y * 0.55, kind: KINDS.circle, colour: 0, tint: 0, ...hidden };
      const c = s.grid % 4, r = Math.floor(s.grid / 4);
      return {
        x: (c - 1.5) * CELL * 0.98,
        y: (r - 1.5) * CELL * 0.98,
        size: CELL * 0.84,
        kind: s.big ? KINDS.circle : KINDS[PILLAR_KIND[s.pillar]],
        colour: 1,
        tint: s.big ? 1 : 0,
        opacity: 1,
      };
    },
    (s, t) => {
      if (s.big) return { x: 20, y: -6, size: 400, kind: KINDS.circle, colour: 1, tint: 1, opacity: 1 };
      if (s.ring == null) return { x: s.x * 0.3, y: s.y * 0.3, kind: KINDS.circle, colour: 0, tint: 0, ...hidden };
      // hug the edge of the core, slightly uneven like the reference, slowly turning
      const a = -Math.PI / 2 + ((s.ring + 0.5) / ringCount) * Math.PI * 2 + t * 0.1;
      const r = 236 + (s.seed - 0.5) * 30 + Math.sin(t * 1.3 + s.seed * 20) * 4;
      return {
        x: 20 + Math.cos(a) * r,
        y: -6 + Math.sin(a) * r,
        size: 70 + (s.seed - 0.5) * 10,
        kind: KINDS[PILLAR_KIND[s.pillar]],
        colour: 1,
        tint: 0,
        opacity: 1,
      };
    },
  ];

  function renderAt(time) {
    const t = still ? 0 : time;
    let u = t % CYCLE;
    let phase = 0;
    while (phase < 2 && u > PHASES[phase].hold + PHASES[phase].move) {
      u -= PHASES[phase].hold + PHASES[phase].move;
      phase++;
    }
    const raw = still ? 0 : clamp((u - PHASES[phase].hold) / PHASES[phase].move);
    const from = states[phase];
    const to = states[(phase + 1) % 3];

    pointer.sx += (pointer.x - pointer.sx) * 0.08;
    pointer.sy += (pointer.y - pointer.sy) * 0.08;
    pointer.son += (pointer.on - pointer.son) * 0.06;

    let textOpacity = 0;
    shapes.forEach((s) => {
      const k = ease(clamp(raw * 1.5 - s.seed * 0.5));
      const a = from(s, t), b = to(s, t);
      let x = lerp(a.x, b.x, k), y = lerp(a.y, b.y, k);
      const kindScale = lerp(a.kind.scale, b.kind.scale, k);
      // a little pop in the middle of each move, like the reference
      let size = Math.max(0, lerp(a.size, b.size, k)) * kindScale * (1 + Math.sin(k * Math.PI) * (s.big ? 0.04 : 0.12));
      const round = lerp(a.kind.round, b.kind.round, k);
      let rot = lerp(a.kind.rot, b.kind.rot, k);

      // shapes lean away from the cursor and turn a little
      if (!s.big && pointer.son > 0.01) {
        const dx = x - pointer.sx, dy = y - pointer.sy;
        const d = Math.hypot(dx, dy) || 1;
        const push = Math.max(0, 1 - d / 150) * pointer.son;
        x += (dx / d) * push * 26;
        y += (dy / d) * push * 26;
        rot += push * 18 * Math.sign(dx || 1);
      }
      if (s.big) textOpacity = clamp((size - 260) / 110) * (phase === 2 ? 1 - k : phase === 1 ? k : 0);

      const pillarRGB = s.big || s.dot ? inkRGB : palette[s.pillar];
      const kc = clamp(k * 1.8 - 0.4); // colour switches in the middle of the move, so it never looks muddy
      let fill = mixRGB(inkRGB, pillarRGB, lerp(a.colour, b.colour, kc));
      fill = mixRGB(fill, coreRGB, lerp(a.tint, b.tint, k));

      s.el.setAttribute("x", (x - size / 2).toFixed(2));
      s.el.setAttribute("y", (y - size / 2).toFixed(2));
      s.el.setAttribute("width", size.toFixed(2));
      s.el.setAttribute("height", size.toFixed(2));
      s.el.setAttribute("rx", (size * round).toFixed(2));
      s.el.setAttribute("transform", rot ? `rotate(${rot.toFixed(2)} ${x.toFixed(2)} ${y.toFixed(2)})` : "");
      s.el.setAttribute("fill", css(fill));
      s.el.setAttribute("opacity", lerp(a.opacity, b.opacity, k).toFixed(3));
      if (s.big) text.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
    });
    text.setAttribute("opacity", textOpacity.toFixed(3));
    onFrame?.(phase, u / (PHASES[phase].hold + PHASES[phase].move));
  }

  let raf = 0, start = 0, visible = true;
  const loop = (now) => {
    if (!start) start = now;
    if (visible && !document.hidden) renderAt((now - start) / 1000);
    raf = requestAnimationFrame(loop);
  };
  const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
  io.observe(svg);

  const onMove = (e) => {
    if (e.pointerType !== "mouse") return;
    const m = svg.getScreenCTM();
    if (!m) return;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
    pointer.x = p.x;
    pointer.y = p.y;
    pointer.on = 1;
  };
  const onLeave = () => (pointer.on = 0);
  const host = svg.parentElement || svg;
  host.addEventListener("pointermove", onMove);
  host.addEventListener("pointerleave", onLeave);

  renderAt(0);
  if (!still && autoplay) raf = requestAnimationFrame(loop);

  return {
    renderAt,
    destroy() {
      cancelAnimationFrame(raf);
      io.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      svg.replaceChildren();
    },
  };
}
