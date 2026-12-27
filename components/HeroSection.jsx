"use client";

/**
 * Towson.AI hero: "from loose ideas to one system".
 * Scroll story in a three.js scene:
 *   loose dots (scattered ideas) -> three glass spheres (Mensen, Processen, Data en AI)
 *   -> they merge into a Venn -> a stream rises from the centre and becomes the Contact button.
 */

import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";

const GROUPS = [
  { name: "Mensen", rgb: [0.88, 0.34, 0.42], apart: [-4.3, 0.55], narrow: [-1.9, 1.0], venn: [-0.95, 0.55] },
  { name: "Processen", rgb: [0.95, 0.66, 0.12], apart: [4.3, 0.55], narrow: [1.9, 1.0], venn: [0.95, 0.55] },
  { name: "Data en AI", rgb: [0.2, 0.52, 0.8], apart: [0, -0.9], narrow: [0, -1.8], venn: [0, -1.05] },
];
const STEPS = ["Richting kiezen.", "AI verantwoord organiseren.", "Toepassingen werkend krijgen."];
const R = 1.55; // sphere radius in world units

// Glass look without textures: clear in the middle, saturated rim, two light reflections
const GLASS_VERTEX = `
  varying vec3 vNormal; varying vec3 vView;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vView = -mv.xyz;
    gl_Position = projectionMatrix * mv;
  }`;
const GLASS_FRAGMENT = `
  uniform vec3 color; uniform float opacity; uniform float solid;
  varying vec3 vNormal; varying vec3 vView;
  void main() {
    vec3 n = normalize(vNormal); vec3 v = normalize(vView);
    float rim = pow(1.0 - max(dot(n, v), 0.0), 2.0);
    float light = max(dot(n, normalize(vec3(-0.5, 0.7, 0.6))), 0.0);
    float spec = pow(max(dot(reflect(-normalize(vec3(-0.5, 0.7, 0.6)), n), v), 0.0), 48.0);
    float back = pow(max(dot(reflect(-normalize(vec3(0.6, -0.6, 0.35)), n), v), 0.0), 14.0);
    vec3 c = mix(color, vec3(1.0), light * 0.34 * (1.0 - solid * 0.5));
    c = mix(c, color * 0.62, rim * 0.55);
    c += spec * 0.95 + back * 0.22;
    float a = mix(0.17 + rim * 0.68, 1.0, solid) + spec * 0.8 + back * 0.15;
    gl_FragColor = vec4(c, clamp(a, 0.0, 1.0) * opacity);
  }`;
const DOT_VERTEX = `
  attribute float size; attribute vec3 tint; varying vec3 vTint; uniform float scale;
  void main() {
    vTint = tint;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = size * scale / -mv.z;
    gl_Position = projectionMatrix * mv;
  }`;
const DOT_FRAGMENT = `
  varying vec3 vTint;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    gl_FragColor = vec4(vTint, smoothstep(0.5, 0.36, d));
  }`;
const SHADOW_FRAGMENT = `
  uniform vec3 color; uniform float opacity; varying vec2 vUv;
  void main() {
    float d = length(vUv - 0.5) * 2.0;
    gl_FragColor = vec4(color, pow(max(1.0 - d, 0.0), 1.8) * opacity);
  }`;

function buildScene(THREE, canvas, compact) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setClearColor(0x000000, 0);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 200);
  const sphere = new THREE.SphereGeometry(1, 72, 72);
  const glass = (rgb, solid = 0) =>
    new THREE.ShaderMaterial({
      vertexShader: GLASS_VERTEX,
      fragmentShader: GLASS_FRAGMENT,
      uniforms: { color: { value: new THREE.Vector3(...rgb) }, opacity: { value: 0 }, solid: { value: solid } },
      transparent: true,
      depthWrite: solid === 1,
    });

  const balls = GROUPS.map((g) => new THREE.Mesh(sphere, glass(g.rgb)));
  const shadows = GROUPS.map((g) => {
    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(1, 1),
      new THREE.ShaderMaterial({
        vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",
        fragmentShader: SHADOW_FRAGMENT,
        uniforms: { color: { value: new THREE.Vector3(...g.rgb) }, opacity: { value: 0 } },
        transparent: true,
        depthWrite: false,
      })
    );
    mesh.rotation.x = -Math.PI / 2;
    return mesh;
  });
  const core = new THREE.Mesh(sphere, glass([0.12, 0.1, 0.11], 1));
  const orbit = new THREE.Mesh(
    new THREE.TorusGeometry(1, 0.006, 8, 180),
    new THREE.MeshBasicMaterial({ color: 0xc94b62, transparent: true, opacity: 0 })
  );

  const count = compact ? 700 : 1600;
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array(count * 3);
  const tints = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const dots = Array.from({ length: count }, (_, i) => {
    const g = i % 3;
    tints.set(GROUPS[g].rgb, i * 3);
    sizes[i] = 0.035 + rand(i + 3000) * 0.055;
    // even spread inside a ball
    const u = rand(i + 10) * 2 - 1;
    const a = rand(i + 20) * Math.PI * 2;
    const r = Math.cbrt(rand(i + 30)) * 0.86;
    const q = Math.sqrt(1 - u * u);
    return {
      g,
      inside: [Math.cos(a) * q * r, u * r, Math.sin(a) * q * r],
      wild: [rand(i) - 0.5, rand(i + 1000) - 0.5, rand(i + 2000) - 0.5],
      seed: rand(i + 3000),
      streams: i % 4 === 0,
    };
  });
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("tint", new THREE.BufferAttribute(tints, 3));
  geometry.setAttribute("size", new THREE.BufferAttribute(sizes, 1));
  const dotMaterial = new THREE.ShaderMaterial({
    vertexShader: DOT_VERTEX,
    fragmentShader: DOT_FRAGMENT,
    uniforms: { scale: { value: 1 } },
    transparent: true,
    depthWrite: false,
  });
  const points = new THREE.Points(geometry, dotMaterial);
  points.frustumCulled = false;

  [...shadows, points, core, orbit, ...balls].forEach((o, i) => {
    o.renderOrder = i;
    scene.add(o);
  });

  return {
    renderer, scene, camera, balls, shadows, core, orbit, dots, points, dotMaterial,
    dispose() {
      scene.traverse((o) => {
        o.geometry?.dispose();
        o.material?.dispose();
      });
      renderer.dispose();
    },
  };
}

const clamp = (v) => Math.min(1, Math.max(0, v));
const lerp = (a, b, t) => a + (b - a) * t;
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const span = (p, from, to) => clamp((p - from) / (to - from));

// Deterministic pseudo-random so every visit looks composed the same way
const rand = (n) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

export default function HeroSection({ onOpenContact, children }) {
  const wrapRef = useRef(null);
  const spacerRef = useRef(null);
  const stickyRef = useRef(null);
  const canvasRef = useRef(null);
  const ctaRef = useRef(null);
  const introRef = useRef(null);
  const stepRefs = useRef([]);
  const barRefs = useRef([]);
  const hintRef = useRef(null);
  const labelRefs = useRef([]);

  useEffect(() => {
    const wrap = wrapRef.current;
    const spacer = spacerRef.current;
    const sticky = stickyRef.current;
    const canvas = canvasRef.current;
    const cta = ctaRef.current;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let W = 0, H = 0, raf = 0, p = 0, target = 0, world = null, V = null, THREE = null, dead = false;
    const mouse = { x: 0, y: 0, sx: 0, sy: 0 };
    const anchor = { x: 0, y: 0 };

    function resize() {
      W = sticky.clientWidth;
      H = sticky.clientHeight;
      const s = sticky.getBoundingClientRect();
      const b = cta.getBoundingClientRect();
      anchor.x = b.left - s.left + b.width / 2;
      anchor.y = b.top - s.top + b.height / 2;
      if (!world) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      world.renderer.setPixelRatio(dpr);
      world.renderer.setSize(W, H, false);
      world.camera.aspect = W / H;
      // push the scene into the lower part of the screen, under the headline
      world.camera.setViewOffset(W, H, 0, -H * (W < 768 ? 0.14 : 0.175), W, H);
      world.dotMaterial.uniforms.scale.value = (H * dpr) / (2 * Math.tan((world.camera.fov * Math.PI) / 360));
    }

    function draw(time) {
      const t = time / 1000;
      p += (target - p) * 0.08;
      const sort = span(p, 0.05, 0.34);
      const merge = ease(span(p, 0.4, 0.64));
      const flow = span(p, 0.74, 0.92);
      const narrow = W < 768;

      if (world) {
        const { camera, balls, shadows, core, orbit, dots, points } = world;
        // camera: pulls in as the spheres join, then drifts around them
        const halfW = lerp(narrow ? 3.7 : 6.2, narrow ? 2.9 : 4.4, merge);
        const tan = Math.tan((camera.fov * Math.PI) / 360);
        const dist = Math.max(halfW / (tan * camera.aspect), lerp(6.2, 5.3, merge) / tan);
        mouse.sx += (mouse.x - mouse.sx) * 0.05;
        mouse.sy += (mouse.y - mouse.sy) * 0.05;
        const swing = Math.sin(t * 0.22) * 0.09 + mouse.sx * 0.35 + Math.sin(merge * Math.PI) * 0.45;
        const lift = 0.12 + mouse.sy * -0.16;
        camera.position.set(Math.sin(swing) * dist, Math.sin(lift) * dist, Math.cos(swing) * Math.cos(lift) * dist);
        camera.lookAt(0, -0.25, 0);
        camera.updateMatrixWorld();

        const size = R * (narrow ? 0.82 : 1);
        const grow = ease(span(p, 0.14, 0.38));
        const centres = GROUPS.map((g, i) => {
          const from = narrow ? g.narrow : g.apart;
          const bob = Math.sin(t * 0.9 + i * 2.1) * 0.12 * (1 - merge * 0.6);
          const near = narrow ? 0.82 : 1;
          return [
            lerp(from[0], g.venn[0] * near, merge),
            lerp(from[1], g.venn[1] * near, merge) + bob,
            (i - 1) * 0.35 * (1 - merge * 0.7),
          ];
        });

        balls.forEach((ball, i) => {
          ball.position.set(...centres[i]);
          ball.scale.setScalar(Math.max(0.001, size * grow));
          ball.material.uniforms.opacity.value = grow;
          const shadow = shadows[i];
          shadow.position.set(centres[i][0], -3.55, centres[i][2]);
          shadow.scale.setScalar(size * 2.7);
          shadow.material.uniforms.opacity.value = grow * 0.3;
        });

        const born = span(p, 0.6, 0.72);
        core.position.set(0, 0.02, 0.9);
        core.scale.setScalar(Math.max(0.001, 0.26 * ease(born) * (1 + Math.sin(t * 3) * 0.06)));
        core.material.uniforms.opacity.value = born;
        orbit.position.set(0, 0, 0);
        orbit.scale.setScalar((narrow ? 2.75 : 3.5) * lerp(0.6, 1, ease(born)));
        orbit.rotation.set(1.25, Math.sin(t * 0.3) * 0.25, t * 0.15);
        orbit.material.opacity = born * 0.55;

        // world point that sits behind the Contact button
        V.set((anchor.x / W) * 2 - 1, -(anchor.y / H) * 2 + 1, 0.5).unproject(camera).sub(camera.position);
        const goal = V.multiplyScalar(-camera.position.z / V.z).add(camera.position);

        const spreadX = dist * tan * camera.aspect * 2.1;
        const attr = points.geometry.attributes.position;
        dots.forEach((d, i) => {
          const local = ease(clamp(sort * 1.5 - d.seed * 0.5));
          const c = centres[d.g];
          const wx = d.wild[0] * spreadX + Math.sin(t * 0.5 + d.seed * 9) * 0.3;
          const wy = d.wild[1] * 4.6 - 0.6 + Math.cos(t * 0.4 + d.seed * 7) * 0.3;
          const wz = d.wild[2] * 6;
          const spin = t * (0.25 + d.g * 0.05);
          const ix = d.inside[0] * Math.cos(spin) - d.inside[2] * Math.sin(spin);
          const iz = d.inside[0] * Math.sin(spin) + d.inside[2] * Math.cos(spin);
          let x = lerp(wx, c[0] + ix * size, local);
          let y = lerp(wy, c[1] + d.inside[1] * size, local);
          let z = lerp(wz, c[2] + iz * size, local) + Math.sin(local * Math.PI) * d.seed * 1.5;
          if (d.streams && flow > 0) {
            const f = ease(clamp(flow * 1.6 - d.seed * 0.6));
            const arc = Math.sin(f * Math.PI);
            x = lerp(x, goal.x + (d.seed - 0.5) * 0.9, f) + arc * (d.seed - 0.5) * 3;
            y = lerp(y, goal.y, f);
            z = lerp(z, 0, f) + arc * 1.2;
            if (f > 0.985) z = 999; // absorbed by the button
          }
          attr.setXYZ(i, x, y, z);
        });
        attr.needsUpdate = true;
        world.renderer.render(world.scene, camera);

        const names = span(p, 0.3, 0.38);
        labelRefs.current.forEach((el, i) => {
          const out = 1 + merge * 0.55;
          V.set(centres[i][0] * out, centres[i][1] * out - (1 - merge) * (size + 0.45), centres[i][2] + size * merge).project(camera);
          const half = el.offsetWidth / 2;
          const x = Math.min(W - half - 8, Math.max(half + 8, (V.x * 0.5 + 0.5) * W));
          el.style.opacity = names;
          el.style.transform = `translate(${x}px, ${(-V.y * 0.5 + 0.5) * H}px) translate(-50%, -50%)`;
        });
      }

      const windows = [[0.14, 0.4], [0.42, 0.62], [0.64, 1.01]];
      stepRefs.current.forEach((el, i) => {
        const [from, to] = windows[i];
        const o = span(p, from, from + 0.05) * (1 - span(p, to - 0.04, to));
        el.style.opacity = o;
        el.style.transform = `translateY(${(1 - o) * 14}px)`;
        barRefs.current[i].style.transform = `scaleX(${span(p, from, to - 0.02)})`;
      });
      const ready = still || !world ? 1 : ease(span(p, 0.86, 0.93));
      cta.style.opacity = ready;
      cta.style.transform = still ? "translateY(96px)" : `scale(${lerp(0.4, 1, ready)})`;
      cta.style.pointerEvents = ready > 0.6 ? "auto" : "none";
      introRef.current.style.opacity = still || !world ? 1 : 1 - ready;
      if (!world && !still) cta.style.transform = "translateY(96px)"; // no WebGL: show both
      hintRef.current.style.opacity = 1 - span(p, 0, 0.04);
    }

    function loop(time) {
      // skip drawing once the next section has fully covered the hero
      if (spacer.getBoundingClientRect().bottom > 0 || still) draw(time);
      raf = requestAnimationFrame(loop);
    }
    function onScroll() {
      target = still ? 0.72 : clamp(-wrap.getBoundingClientRect().top / Math.max(1, spacer.offsetHeight));
      if (still) p = target;
    }
    const onMove = (e) => {
      if (e.pointerType !== "mouse") return;
      mouse.x = e.clientX / W - 0.5;
      mouse.y = e.clientY / H - 0.5;
    };
    const onResize = () => {
      resize();
      onScroll();
    };
    // Keyboard users can reach the button without scrolling through the story
    const onFocus = () => {
      if (!still && target < 0.93) window.scrollTo({ top: wrap.offsetTop + spacer.offsetHeight * 0.95 });
    };

    resize();
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    sticky.addEventListener("pointermove", onMove);
    cta.addEventListener("focus", onFocus);

    // three.js is loaded after the page is on screen
    import("three").then((lib) => {
      if (dead) return;
      THREE = lib;
      try {
        world = buildScene(THREE, canvas, window.innerWidth < 768);
        V = new THREE.Vector3();
      } catch {
        world = null;
      }
      resize();
      raf = requestAnimationFrame(loop);
    });

    return () => {
      dead = true;
      cancelAnimationFrame(raf);
      world?.dispose();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      sticky.removeEventListener("pointermove", onMove);
      cta.removeEventListener("focus", onFocus);
    };
  }, []);

  return (
    <div id="home" className="-mt-18">
      <div ref={wrapRef} className="relative">
        <section ref={stickyRef} className="sticky top-0 h-svh overflow-hidden bg-[#FBF7F6] text-[#171717]">
          <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full" />

          {GROUPS.map((g, i) => (
            <span
              key={g.name}
              ref={(el) => (labelRefs.current[i] = el)}
              style={{ opacity: 0 }}
              className="pointer-events-none absolute left-0 top-0 whitespace-nowrap rounded-full border border-white bg-white/80 px-3.5 py-1.5 text-xs font-semibold shadow-[0_8px_24px_-8px_rgba(23,23,23,0.25)] backdrop-blur sm:text-[15px]"
            >
              {g.name}
            </span>
          ))}

          <div className="pointer-events-none relative flex h-full flex-col items-center px-5 pt-[clamp(96px,14vh,160px)] text-center">
            <h1 className="text-[clamp(36px,5.4vw,80px)] font-medium leading-[1.04] tracking-[-0.035em]">
              <span className="block">Van AI ambitie naar</span>
              <span className="block text-[#C94B62]">resultaat in de praktijk</span>
            </h1>

            <div className="relative mt-6 flex w-full justify-center">
              <p ref={introRef} className="absolute top-0 max-w-[560px] text-[15px] leading-relaxed text-[#171717]/65 sm:text-[17px]">
                Towson.AI helpt organisaties richting kiezen, AI verantwoord organiseren en toepassingen werkend krijgen.
              </p>
              <button
                ref={ctaRef}
                type="button"
                onClick={() => onOpenContact?.("algemeen")}
                style={{ opacity: 0 }}
                className="inline-flex h-13 cursor-pointer items-center gap-2 rounded-full bg-[#171717] px-8 text-[15px] font-medium text-white shadow-[0_18px_40px_-14px_rgba(201,75,98,0.9)] transition-colors hover:bg-[#C94B62]"
              >
                Contact <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="pointer-events-none absolute inset-x-0 bottom-5 flex flex-col items-center gap-4 px-5">
            <div className="relative h-8 w-full">
              {STEPS.map((step, i) => (
                <p
                  key={step}
                  ref={(el) => (stepRefs.current[i] = el)}
                  style={{ opacity: 0 }}
                  className="absolute inset-x-0 text-center text-[19px] font-medium tracking-[-0.02em] sm:text-2xl"
                >
                  <span className="mr-3 text-sm text-[#C94B62]">0{i + 1}</span>
                  {step}
                </p>
              ))}
            </div>
            <div aria-hidden="true" className="flex gap-2">
              {STEPS.map((step, i) => (
                <span key={step} className="h-[3px] w-14 overflow-hidden rounded-full bg-[#171717]/10">
                  <span ref={(el) => (barRefs.current[i] = el)} style={{ transform: "scaleX(0)" }} className="block h-full origin-left bg-[#C94B62]" />
                </span>
              ))}
            </div>
          </div>

          <p ref={hintRef} aria-hidden="true" className="absolute inset-x-0 bottom-14 animate-bounce text-center text-xl text-[#C94B62] motion-reduce:hidden">
            ↓
          </p>
        </section>

        <div ref={spacerRef} aria-hidden="true" className="h-[380vh] motion-reduce:hidden" />

        <div className="relative z-10 bg-[#F7F4EF]">{children}</div>
      </div>
    </div>
  );
}
