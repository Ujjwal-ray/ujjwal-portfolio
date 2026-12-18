import { cn } from "../../lib/utils.js";

// The three little symbols from the reference design: ✷ ✦ ♣

function starPoints(spikes, outer, inner) {
  return Array.from({ length: spikes * 2 }, (_, i) => {
    const angle = (Math.PI / spikes) * i - Math.PI / 2;
    const r = i % 2 ? inner : outer;
    return `${(12 + r * Math.cos(angle)).toFixed(2)},${(12 + r * Math.sin(angle)).toFixed(2)}`;
  }).join(" ");
}

const BURST = starPoints(8, 12, 4.8);
const SEAL = starPoints(18, 12, 10.6);

export function Burst(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <polygon points={BURST} />
    </svg>
  );
}

export function Sparkle(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 0c.9 6.6 5.4 11.1 12 12-6.6.9-11.1 5.4-12 12-.9-6.6-5.4-11.1-12-12C6.6 11.1 11.1 6.6 12 0Z" />
    </svg>
  );
}

export function Clover(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <circle cx="12" cy="6.3" r="5.4" />
      <circle cx="17.7" cy="12" r="5.4" />
      <circle cx="12" cy="17.7" r="5.4" />
      <circle cx="6.3" cy="12" r="5.4" />
      <circle cx="12" cy="12" r="2" />
    </svg>
  );
}

/** A round, scalloped "seal" sticker shape. */
export function Seal(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <polygon points={SEAL} />
    </svg>
  );
}

/** ✷ ✦ ♣ in a row. Size it with a text-* class; colour with text-* too. */
export function SparkleRow({ className, accent = 1 }) {
  const glyphs = [Burst, Sparkle, Clover];
  return (
    <div className={cn("flex items-center gap-[0.45em]", className)} aria-hidden="true">
      {glyphs.map((Glyph, i) => (
        <Glyph
          key={i}
          className={cn(
            "size-[1em] transition-transform duration-500 hover:rotate-90",
            i === accent && "text-volt",
          )}
        />
      ))}
    </div>
  );
}
