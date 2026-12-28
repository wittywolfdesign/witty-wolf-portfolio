// Seasonal layer behaviour (see src/season.ts and src/styles/xmas.css).
//  - the footer tree draws on, and the Three Kings walk in, once, when they
//    scroll into view
//  - the bells are a button: hover swings them silently, a click or tap
//    swings them and plays a short soft jingle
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

  // six small strikes over a good second, each a bright inharmonic
  // "ting" with its own slight detune and timing drift
  const pitches = [1760, 2093, 1568, 2349, 1865, 2093];
  let t = t0;
  pitches.forEach((base, i) => {
    const f = base * (1 + (Math.random() - 0.5) * 0.06);
    const level = (i === 0 ? 1 : 0.55 + Math.random() * 0.4) * (1 - i * 0.07);
    const decay = 0.6 + Math.random() * 0.25;
    [[1, 1], [2.76, 0.42], [5.4, 0.16]].forEach(([ratio, amp]) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = f * ratio;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(level * amp, t + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, t + decay / Math.sqrt(ratio));
      osc.connect(g).connect(out);
      osc.start(t);
      osc.stop(t + decay + 0.05);
      oscs.push(osc);
    });
    t += 0.1 + Math.random() * 0.08;
  });
  window.setTimeout(() => {
    out.disconnect();
    if (voice === mine) voice = undefined;
  }, 2500);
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
