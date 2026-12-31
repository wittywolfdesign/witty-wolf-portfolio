// New Year fireworks in the home hero (see XmasFireworks.astro).
// Every spark follows a closed formula of its age (launch speed, air drag,
// gravity), so a tail is the same formula a moment earlier and nothing has
// to be stored per frame. Out of season the canvas is display: none and
// nothing runs.
const reduced = matchMedia("(prefers-reduced-motion: reduce)");

type Shell = {
  at: number; // launch, in seconds
  x: number; // place of the burst, as a fraction of the sky
  y: number;
  size: number; // radius, as a fraction of the base radius
  tint: number; // index in the palette
  core?: number; // second colour in the middle
  willow?: boolean; // long, drooping gold tails
};
type Spark = { vx: number; vy: number; life: number; tint: number; seed: number };

const CLIMB = 0.95; // seconds from launch to burst
const LIFE = 1.9;
const DRAG = 2.4;

const WIDE: Shell[] = [
  { at: 0.3, x: 0.6, y: 0.36, size: 1, tint: 0 },
  { at: 1.3, x: 0.82, y: 0.26, size: 0.85, tint: 2, core: 0 },
  { at: 2.2, x: 0.67, y: 0.22, size: 0.8, tint: 0, core: 1 },
  { at: 3.0, x: 0.72, y: 0.5, size: 1.1, tint: 0, core: 2 },
  { at: 4.1, x: 0.9, y: 0.38, size: 0.8, tint: 0 },
  { at: 4.7, x: 0.6, y: 0.62, size: 0.8, tint: 2 },
  { at: 5.7, x: 0.68, y: 0.28, size: 1, tint: 1, core: 0 },
  // finale
  { at: 6.9, x: 0.6, y: 0.34, size: 0.9, tint: 2, core: 0 },
  { at: 7.1, x: 0.88, y: 0.3, size: 0.9, tint: 0, core: 1 },
  { at: 7.5, x: 0.7, y: 0.36, size: 1.45, tint: 0, willow: true },
];
// phones: the same show, spread over the full width
const NARROW: Shell[] = WIDE.map((s, i) => ({
  ...s,
  x: [0.62, 0.8, 0.3, 0.6, 0.82, 0.25, 0.68, 0.28, 0.78, 0.52][i],
  y: [0.24, 0.13, 0.2, 0.4, 0.28, 0.5, 0.16, 0.22, 0.3, 0.26][i],
}));

// ink-side tints on paper, lit-up ones on the dark page
const PALETTE = {
  light: ["#E08A1E", "#1A1714", "#C2452D"],
  dark: ["#FFB347", "#FFF3D6", "#FF7A55"],
};

function sparksFor(shell: Shell): Spark[] {
  const sparks: Spark[] = [];
  const add = (n: number, speed: number, tint: number) => {
    // even points on a sphere, seen from the front: that is what makes it
    // read as a ball of fire instead of a flat star
    const turn = Math.random() * 6.28;
    for (let i = 0; i < n; i++) {
      const z = 1 - (2 * (i + 0.5)) / n;
      const a = i * 2.39996 + turn;
      const r = Math.sqrt(1 - z * z);
      const v = speed * (0.93 + Math.random() * 0.12);
      sparks.push({
        vx: Math.cos(a) * r * v,
        vy: z * v,
        life: LIFE * (shell.willow ? 1.5 : 1) * (0.72 + Math.random() * 0.28),
        tint,
        seed: Math.random() * 6.28,
      });
    }
  };
  add(Math.round(74 * Math.min(1.2, shell.size)), 1, shell.tint);
  if (shell.core !== undefined) add(26, 0.48, shell.core);
  return sparks;
}

function start(canvas: HTMLCanvasElement) {
  const g = canvas.getContext("2d");
  if (!g || canvas.dataset.lit || !canvas.offsetWidth) return;
  canvas.dataset.lit = "";

  let w = 0, h = 0, base = 0;
  let shells: (Shell & { sparks: Spark[] })[] = [];
  const fit = () => {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    w = canvas.offsetWidth;
    h = canvas.offsetHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.lineCap = "round";
    base = Math.max(95, Math.min(w * 0.15, h * 0.34, 230));
  };
  fit();
  shells = (w < 900 ? NARROW : WIDE).map((s) => ({ ...s, sparks: sparksFor(s) }));

  const colours = () =>
    PALETTE[document.documentElement.dataset.theme === "dark" ? "dark" : "light"];

  const line = (x1: number, y1: number, x2: number, y2: number, width: number, alpha: number) => {
    g.globalAlpha = Math.max(0, Math.min(1, alpha));
    g.lineWidth = width;
    g.beginPath();
    g.moveTo(x1, y1);
    g.lineTo(x2, y2);
    g.stroke();
  };

  const drawShell = (s: (typeof shells)[number], t: number, tints: string[]) => {
    const x = s.x * w, y = s.y * h;
    if (t < 0) return;

    if (t < CLIMB) {
      // the climb: fast at first, slowing towards the top, with a tail
      const from = Math.min(h, y + 420);
      const pos = (k: number) => {
        const e = 1 - (1 - Math.max(0, k)) ** 2;
        return [x + Math.sin(k * 5 + s.x * 9) * 3 - (1 - e) * 26 * (s.x - 0.4), from + (y - from) * e];
      };
      const k = t / CLIMB;
      g.strokeStyle = tints[0];
      for (let i = 0; i < 9; i++) {
        const [ax, ay] = pos(k - i * 0.032);
        const [bx, by] = pos(k - (i + 1) * 0.032);
        line(ax, ay, bx, by, 3.6 - i * 0.3, 1 - i / 9);
      }
      return;
    }

    const age = t - CLIMB;
    const reach = base * s.size;
    if (age < 0.28) {
      // the flash
      const f = age / 0.28;
      const r = reach * (0.18 + f * 0.4);
      const glow = g.createRadialGradient(x, y, 0, x, y, r);
      glow.addColorStop(0, tints[0]);
      glow.addColorStop(1, tints[0] + "00");
      g.globalAlpha = (1 - f) * 0.85;
      g.fillStyle = glow;
      g.beginPath();
      g.arc(x, y, r, 0, 6.29);
      g.fill();
    }

    const drag = s.willow ? 1.7 : DRAG;
    const fall = base * (s.willow ? 0.75 : 0.5);
    const at = (p: Spark, a: number) => {
      const e = 1 - Math.exp(-drag * Math.max(0, a));
      return [x + p.vx * reach * e, y + p.vy * reach * e + fall * (Math.max(0, a) - e / drag)];
    };
    const steps = s.willow ? 9 : 7;
    const gap = s.willow ? 0.075 : 0.06;
    for (const p of s.sparks) {
      if (age >= p.life) continue;
      const left = 1 - age / p.life;
      // bright for most of its life, then it gutters out
      let glow = Math.min(1, left * 2.2);
      if (left < 0.4) glow *= 0.65 + 0.35 * Math.sin(age * 38 + p.seed);
      g.strokeStyle = tints[p.tint];
      let [ax, ay] = at(p, age);
      for (let i = 0; i < steps; i++) {
        const [bx, by] = at(p, age - (i + 1) * gap);
        const f = 1 - i / steps;
        line(ax, ay, bx, by, 0.7 + 1.8 * f, glow * f * (0.4 + 0.6 * f));
        ax = bx;
        ay = by;
      }
      // the burning head
      [ax, ay] = at(p, age);
      g.globalAlpha = glow;
      g.fillStyle = tints[p.tint];
      g.beginPath();
      g.arc(ax, ay, 1.2 + 1.1 * left, 0, 6.29);
      g.fill();
    }
  };

  if (reduced.matches) {
    // no show, just a still: three open bursts, a little quieter
    const still = () => {
      if (!canvas.isConnected) return stop();
      fit();
      shells.slice(0, 3).forEach((s) => drawShell(s, CLIMB + 0.6, colours()));
    };
    const theme = new MutationObserver(still);
    const stop = () => {
      theme.disconnect();
      removeEventListener("resize", still);
    };
    theme.observe(document.documentElement, { attributeFilter: ["data-theme"] });
    addEventListener("resize", still);
    still();
    return;
  }

  // own clock with a capped step: in a background tab the show waits
  let t = 0, last = 0;
  const end = Math.max(...shells.map((s) => s.at)) + CLIMB + LIFE * 1.5;
  const frame = (now: number) => {
    if (!canvas.isConnected) return;
    t += last ? Math.min(0.05, (now - last) / 1000) : 0;
    last = now;
    if (canvas.offsetWidth !== w || canvas.offsetHeight !== h) fit();
    g.clearRect(0, 0, w, h);
    if (t > end) return;
    const tints = colours();
    for (const s of shells) drawShell(s, t - s.at, tints);
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}

const init = () => document.querySelectorAll<HTMLCanvasElement>("[data-fireworks]").forEach(start);
init();
document.addEventListener("astro:page-load", init);
