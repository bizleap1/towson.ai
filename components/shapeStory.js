/**
 * Reference video 0:02.6 – 0:06.0, driven by scroll. Coordinates are measured from the video frames.
 *   grid (4x4, one grey) -> burst into a ring around a growing grey core -> ring turns -> rises out.
 */
const NS = "http://www.w3.org/2000/svg";
const INK = "#2F2F2F";
const CORE = "#D2D0CD";

const GRID_CORE = { x: 835, y: 530, r: 41 };
const RING_CORE = { x: 822, y: 541, r: 168 };
// 15 ring positions from the 0:04.4 frame
const RING = [[817, 276], [893, 321], [996, 327], [805, 333], [723, 339], [954, 373], [657, 400], [1016, 429], [1087, 501], [1029, 517], [611, 521], [1035, 603], [671, 685], [982, 686], [830, 751]];
// grid cells (column, row); cell 1,2 is the grey core
const GRID = [...Array(16).keys()].filter((i) => i !== 9).map((i) => [751 + (i % 4) * 84, 362 + Math.floor(i / 4) * 84]);
// small dots around the grid that shrink away at the start
const EXTRA = [[1007, 278, 34], [1085, 278, 10], [1085, 362, 24], [1087, 530, 22], [751, 700, 26], [919, 700, 20], [1090, 696, 9], [1003, 778, 22]];

const clamp = (v) => Math.min(1, Math.max(0, v));
const range = (v, a, b) => clamp((v - a) / (b - a));
const lerp = (a, b, t) => a + (b - a) * t;
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

// pair grid circles with ring positions by angle, so nothing crosses over
const byAngle = (c) => (p, q) => Math.atan2(p[1] - c.y, p[0] - c.x) - Math.atan2(q[1] - c.y, q[0] - c.x);
const FROM = [...GRID].sort(byAngle({ x: 877, y: 488 }));
const TO = [...RING].sort(byAngle(RING_CORE));

export function createShapeStory(svg) {
    svg.setAttribute("viewBox", "560 225 580 580");
    svg.style.overflow = "visible";
    const layer = document.createElementNS(NS, "g");
    const circle = (fill) => {
        const el = document.createElementNS(NS, "circle");
        el.setAttribute("fill", fill);
        layer.appendChild(el);
        return el;
    };
    const core = circle(CORE);
    const dots = FROM.map(() => circle(INK));
    const extras = EXTRA.map(() => circle(INK));
    svg.appendChild(layer);
    const set = (el, x, y, r) => {
        el.setAttribute("cx", x.toFixed(1));
        el.setAttribute("cy", y.toFixed(1));
        el.setAttribute("r", Math.max(0, r).toFixed(1));
    };

    return {
        /** t = time in the reference video, 2.6 to 6 */
        renderAt(t) {
            const settle = ease(range(t, 2.6, 3.2)); // loose -> neat grid
            const gather = ease(range(t, 3.75, 4.0)); // grid -> tight ring
            const burst = ease(range(t, 4.0, 4.35)); // tight ring -> big ring
            const rise = range(t, 5.0, 6.0) ** 2;
            const turn = range(t, 4.35, 6.0) * 0.22;
            const cx = lerp(lerp(GRID_CORE.x, 868, gather), RING_CORE.x, burst);
            const cy = lerp(lerp(GRID_CORE.y, 490, gather), RING_CORE.y, burst);
            const cr = lerp(lerp(lerp(14, GRID_CORE.r, settle), 78, gather), RING_CORE.r, burst) + range(t, 4.35, 5.4) * 10;
            set(core, cx, cy, cr);

            dots.forEach((el, i) => {
                const [gx, gy] = FROM[i];
                const dx = TO[i][0] - RING_CORE.x, dy = TO[i][1] - RING_CORE.y;
                const d = Math.hypot(dx, dy), a = Math.atan2(dy, dx) + turn;
                const k = lerp(0.52, 1, burst) * (1 + range(t, 4.35, 5.4) * 0.03);
                const rx = cx + Math.cos(a) * d * k, ry = cy + Math.sin(a) * d * k;
                const small = i % 4 === 1 ? 0.45 : 0.85 + (i % 3) * 0.08;
                set(el, lerp(gx, rx, gather), lerp(gy, ry, gather), 41.5 * lerp(small, 1, settle));
            });
            extras.forEach((el, i) => {
                const [x, y, r] = EXTRA[i];
                set(el, x, y, r * (1 - ease(range(t, 2.7 + i * 0.05, 3.3 + i * 0.06))));
            });
            layer.setAttribute("transform", `translate(0 ${(-rise * 800).toFixed(1)})`);
        },
        destroy: () => svg.replaceChildren(),
    };
}