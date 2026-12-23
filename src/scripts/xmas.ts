// Christmas layer behaviour (see src/season.ts and src/styles/xmas.css).
// Two small things only: the footer tree draws on once when it scrolls into
// view, and the bells swing again when the mouse passes over them. The bells
// never catch the pointer, so "hover" is a proximity check on mousemove.
// Out of season, or with reduced motion, nothing here runs.
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
let abort: AbortController | undefined;

function initXmas() {
  abort?.abort();
  if (!document.documentElement.hasAttribute("data-xmas") || reduced.matches) return;
  abort = new AbortController();
  const { signal } = abort;

  const tree = document.querySelector<SVGElement>("[data-xmas-tree]");
  if (tree && "IntersectionObserver" in window && !tree.classList.contains("is-drawn")) {
    tree.classList.add("is-armed");
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        tree.classList.add("is-drawn");
        io.disconnect();
      },
      { threshold: 0.6 }
    );
    io.observe(tree);
    signal.addEventListener("abort", () => io.disconnect());
  }

  const bells = document.querySelector<SVGElement>("[data-xmas-bells]");
  if (bells && matchMedia("(hover: hover) and (pointer: fine)").matches) {
    let inside = false;
    document.addEventListener(
      "mousemove",
      (e) => {
        const r = bells.getBoundingClientRect();
        const now =
          e.clientX >= r.left && e.clientX <= r.right &&
          e.clientY >= r.top && e.clientY <= r.bottom;
        if (now && !inside && !bells.classList.contains("is-swing")) {
          bells.classList.add("is-swing");
          window.setTimeout(() => bells.classList.remove("is-swing"), 1900);
        }
        inside = now;
      },
      { passive: true, signal }
    );
  }
}

initXmas();
document.addEventListener("astro:page-load", initXmas);
