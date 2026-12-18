import { cn } from "../../lib/utils.js";

// Draws a ragged, torn-paper edge, the way the black band in the
// reference looks ripped out of the page. The randomness is "seeded",
// so the tear is the same shape every time the page loads.

function seeded(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export function tearPaths(seed, points = 84) {
  const rand = seeded(seed);
  const width = 1200;
  const step = width / points;
  let paper = "M0 40 ";
  let fibre = "M0 40 ";
  for (let i = 0; i <= points; i++) {
    const x = (i * step).toFixed(1);
    // mostly small wobble, with the occasional deeper bite
    const bite = rand() > 0.86 ? rand() * 12 : 0;
    const y = 16 + rand() * 9 + bite;
    paper += `L${x} ${y.toFixed(1)} `;
    fibre += `L${x} ${(y - 1.4 - rand() * 3.2).toFixed(1)} `;
  }
  return { paper: `${paper}L1200 40Z`, fibre: `${fibre}L1200 40Z` };
}

const EDGES = { top: tearPaths(11), bottom: tearPaths(29) };

/** Place inside a `relative` black section. side="top" | "bottom" */
export default function TornEdge({ side = "top", className }) {
  const { paper, fibre } = EDGES[side];
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 40"
      preserveAspectRatio="none"
      className={cn(
        "pointer-events-none absolute inset-x-0 h-9 w-full md:h-11",
        side === "top" ? "bottom-full -mb-px" : "top-full -mt-px -scale-y-100",
        className,
      )}
    >
      {/* the pale, fibrous core you see where paper rips */}
      <path d={fibre} fill="rgb(214 222 255 / 0.22)" />
      <path d={paper} fill="var(--color-ink)" />
    </svg>
  );
}
