// Seasonal layer behaviour (see src/season.ts and src/styles/xmas.css).
//  - the footer tree draws on, and the Three Kings walk in, once, when they
//    scroll into view
//  - the bells are a button: hover swings them silently, a click or tap
//    swings them and plays the first line of "Jingle Bells"
// Sound is made with Web Audio, no file. The audio context is created on
// the first click and never before; nothing here makes sound on load,
// scroll or hover. Out of season nothing is displayed, so nothing binds.
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
let abort: AbortController | undefined;

/* ---------- jingle ---------- */
let ctx: AudioContext | undefined;
let voice: { out: GainNode; oscs: OscillatorNode[] } | undefined; // the jingle now sounding, if any

function jingle() {
  const AC: typeof AudioContext | undefined =
    window.AudioContext ?? (window as any).webkitAudioContext;
  if (!AC) return;
  ctx ??= new AC();
  // wait until the context really runs, so the first strikes are not lost
  if (ctx.state === "running") ring(ctx);
  else ctx.resume().then(() => ring(ctx!)).catch(() => {});
}

function ring(ctx: AudioContext) {
  const t0 = ctx.currentTime + 0.06;

  // a new ring replaces the one still sounding: clicks never stack
  if (voice) {
    const old = voice;
    old.out.gain.setTargetAtTime(0, t0, 0.012);
    old.oscs.forEach((o) => { try { o.stop(t0 + 0.08); } catch {} });
    window.setTimeout(() => old.out.disconnect(), 200);
  }
  const out = ctx.createGain();
  out.gain.value = 0.3; // clearly audible on laptop speakers; 0.05 was not
  out.connect(ctx.destination);
  const oscs: OscillatorNode[] = [];
  const mine = (voice = { out, oscs });

  // the opening line of "Jingle Bells" (Pierpont, 1857, public domain) on a
  // small bell: [frequency in Hz, beat, decay in seconds]
  const C = 1046.5, D = 1174.7, E = 1318.5, G = 1568;
  const beat = 0.2;
  const notes = [
    [E, 0, 0.7], [E, 1, 0.7], [E, 2, 0.7],
    [E, 4, 0.7], [E, 5, 0.7], [E, 6, 0.7],
    [E, 8, 0.7], [G, 9, 0.7], [C, 10, 0.7], [D, 11.5, 0.7], [E, 12, 1.2],
  ];
  notes.forEach(([f, at, decay]) => {
    const t = t0 + at * beat;
    // each strike: the note plus three quieter bell partials
    [[1, 1], [2, 0.35], [2.76, 0.22], [5.4, 0.07]].forEach(([ratio, amp]) => {
      const end = t + decay / Math.sqrt(ratio);
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = f * ratio;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(amp, t + 0.004);
      g.gain.exponentialRampToValueAtTime(amp * 0.0015, end);
      osc.connect(g).connect(out);
      osc.start(t);
      osc.stop(end);
      oscs.push(osc);
    });
  });
  window.setTimeout(() => {
    out.disconnect();
    if (voice === mine) voice = undefined;
  }, 4500);
}

/* ---------- swing (hover and click; the arrival swing is CSS) ---------- */
const SWING = [0, 9, -6, 3.5, -1.5, 0].map((deg) => ({ transform: `rotate(${deg}deg)` }));
let swingUntil = 0;
function swing(bells: HTMLElement) {
  if (reduced.matches || performance.now() < swingUntil) return;
  swingUntil = performance.now() + 900;
  bells.querySelectorAll<SVGGElement>(".xbell").forEach((b, i) => {
    b.animate(SWING, { duration: 1400, delay: i * 70, easing: "cubic-bezier(0.3, 0, 0.3, 1)" });
  });
}

function initXmas() {
  abort?.abort();
  abort = new AbortController();
  const { signal } = abort;

  const bells = document.querySelector<HTMLElement>("[data-xmas-bells]");
  if (bells) {
    bells.addEventListener("click", () => { swing(bells); jingle(); }, { signal });
    bells.addEventListener(
      "pointerenter",
      (e) => { if (e.pointerType === "mouse") swing(bells); },
      { signal }
    );
  }

  if (reduced.matches || !("IntersectionObserver" in window)) return;
  document.querySelectorAll<SVGElement>("[data-xmas-draw]").forEach((el) => {
    if (el.classList.contains("is-drawn") || getComputedStyle(el).display === "none") return;
    el.classList.add("is-armed");
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        el.classList.add("is-drawn");
        io.disconnect();
      },
      { threshold: 0.6 }
    );
    io.observe(el);
    signal.addEventListener("abort", () => io.disconnect());
  });
}

initXmas();
document.addEventListener("astro:page-load", initXmas);
