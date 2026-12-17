import Reveal from "./Reveal.jsx";
import { SparkleRow } from "./Glyphs.jsx";
import { cn } from "../../lib/utils.js";

/** "02 ── Skills" label, a big wide title, and an optional intro line. */
export default function SectionHeading({ index, kicker, title, id, size = "lg", children, className }) {
  return (
    <div className={cn("mb-12 md:mb-16", className)}>
      <Reveal>
        <p className="kicker flex items-center gap-3">
          <span className="text-volt-soft">{index}</span>
          <span className="h-px w-10 bg-line" aria-hidden="true" />
          {kicker}
        </p>
      </Reveal>
      <Reveal delay={0.05}>
        <h2
          id={id}
          className={cn(
            "font-wide mt-5 flex flex-wrap items-center gap-x-[0.3em] gap-y-2 uppercase",
            size === "lg" ? "text-[clamp(2.4rem,7.6vw,6.25rem)]" : "text-[clamp(2.4rem,5.4vw,4.5rem)]",
          )}
        >
          {title}
          <SparkleRow className="text-[0.3em]" />
        </h2>
      </Reveal>
      {children && (
        <Reveal delay={0.1}>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{children}</p>
        </Reveal>
      )}
    </div>
  );
}
