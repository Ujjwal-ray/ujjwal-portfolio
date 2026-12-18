import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { profile } from "../../data/portfolio.js";
import { withBase } from "../../lib/utils.js";

/* ------------------------------------------------------------------ */
/* Band shape: traced from the reference, in % of the band's box.      */
/* The black dips down from both top corners and the paper above it is */
/* torn in a long sloping curve; the bottom tear rises gently to the   */
/* middle. Each edge is roughened with a seeded jitter so it reads as  */
/* real torn paper and never changes between renders.                  */
/* ------------------------------------------------------------------ */

const TOP = [[0, 0], [3, 1], [7, 10], [14, 14.5], [26, 16.5], [36, 15], [46, 11.5], [56, 10], [66, 11], [76, 9], [86, 7], [93, 3.5], [97, 0.5], [100, 0]];
const BOTTOM = [[0, 87.5], [12, 86], [25, 83.5], [38, 82], [50, 84], [62, 86.5], [75, 88.5], [88, 88], [100, 86.5]];

function rng(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const lerpKnots = (k, x) => {
  for (let i = 1; i < k.length; i++) {
    if (x <= k[i][0]) {
      const [x0, y0] = k[i - 1];
      const [x1, y1] = k[i];
      return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0);
    }
  }
  return k[k.length - 1][1];
};

/** A torn line following the knots, plus a second, rougher line `away` from it (the paper's white rim). */
function tear(knots, seed, away) {
  const r = rng(seed);
  const edge = [];
  const rim = [];
  for (let x = 0; x <= 100.001; x += 0.45 + r() * 0.5) {
    const base = lerpKnots(knots, x);
    const spike = r() < 0.12 ? (r() - 0.5) * 2.6 : 0;
    edge.push([x, base + (r() - 0.5) * 0.9 + spike]);
    rim.push([x, base + away * (0.9 + r() * 1.9) + (r() - 0.5) * 0.6]);
  }
  edge[edge.length - 1][0] = 100;
  rim[rim.length - 1][0] = 100;
  return { edge, rim };
}

const pts = (list) => list.map(([x, y]) => `${x.toFixed(2)}% ${y.toFixed(2)}%`).join(",");
const top = tear(TOP, 11, -1);
const bottom = tear(BOTTOM, 23, 1);

const BAND = `polygon(${pts(top.edge)},${pts([...bottom.edge].reverse())})`;
const PHOTO = `polygon(0% -20%,100% -20%,${pts([...bottom.edge].reverse())})`;
const TOP_RIM = `polygon(${pts(top.edge)},${pts([...top.rim].reverse())})`;
const BOTTOM_RIM = `polygon(${pts(bottom.edge)},${pts([...bottom.rim].reverse())})`;

/* ------------------------------------------------------------------ */
/* Curved marquee: the name runs along a gentle smile-shaped curve.    */
/* ------------------------------------------------------------------ */

const VB_W = 1586;
const VB_H = 746;
const CURVE = "M -520 300 Q 793 560 2106 300";
const UNIT = `${profile.name} \u2726 \u2663 Developer \u2726 \u2663 `.toUpperCase();
const REPEAT = 6;
const SPEED = 70; // svg units per second

function CurvedText() {
  const measureRef = useRef(null);
  const pathRef = useRef(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let unit = 0;
    let start = 0;
    const measure = () => {
      unit = measureRef.current?.getComputedTextLength() || 0;
    };
    measure();
    document.fonts?.ready.then(measure);
    if (reduce) return undefined;

    const tick = (t) => {
      if (!start) start = t;
      if (unit && pathRef.current) {
        const offset = -(((t - start) / 1000) * SPEED) % unit;
        pathRef.current.setAttribute("startOffset", offset.toFixed(1));
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const textProps = {
    className: "font-wide",
    fontSize: 250,
    fill: "#f4f4f2",
    style: { letterSpacing: "-0.01em" },
  };

  return (
    <svg
      viewBox={`0 0 ${VB_W} ${VB_H}`}
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 h-full w-full"
    >
      <defs>
        <path id="nameband-curve" d={CURVE} />
      </defs>
      {/* invisible copy, only to measure one repeat */}
      <text {...textProps} ref={measureRef} opacity="0" x="0" y="-999">
        {UNIT}
      </text>
      <text {...textProps}>
        <textPath ref={pathRef} href="#nameband-curve" startOffset="0">
          {UNIT.repeat(REPEAT)}
        </textPath>
      </text>
    </svg>
  );
}

/**
 * Black torn band, your name curving across it, and your photo stuck on top
 * as a red-edged cut-out, all following the reference.
 */
export default function NameBand() {
  return (
    <section aria-hidden="true" className="on-dark relative my-12 md:my-16">
      <div className="relative aspect-[1586/746] min-h-[22rem] w-full">
        {/* the black band with the curved, scrolling name */}
        <div style={{ clipPath: BAND }} className="absolute inset-0 overflow-hidden bg-ink">
          <CurvedText />
        </div>

        {/* white torn rim of the paper above, under the photo */}
        <div className="pointer-events-none absolute inset-0 [filter:drop-shadow(0_3px_3px_rgb(0_0_0/0.45))]">
          <div style={{ clipPath: TOP_RIM }} className="absolute inset-0 bg-[#f7f7f4]" />
        </div>

        {/* the photo sticker, torn off with the band at the bottom */}
        <div style={{ clipPath: PHOTO }} className="pointer-events-none absolute inset-0 z-10">
          <motion.img
            src={withBase(profile.bandPhoto)}
            alt=""
            width="837"
            height="676"
            loading="lazy"
            initial={{ y: "12%", opacity: 0 }}
            whileInView={{ y: "0%", opacity: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ type: "spring", stiffness: 90, damping: 16 }}
            className="absolute left-1/2 top-[0.4%] h-[90.8%] w-auto max-w-none -translate-x-1/2"
          />
        </div>

        {/* white torn rim of the paper below, over the photo */}
        <div className="pointer-events-none absolute inset-0 z-20 [filter:drop-shadow(0_-3px_3px_rgb(0_0_0/0.45))]">
          <div style={{ clipPath: BOTTOM_RIM }} className="absolute inset-0 bg-[#f7f7f4]" />
        </div>
      </div>
    </section>
  );
}
