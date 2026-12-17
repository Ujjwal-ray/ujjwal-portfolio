import { motion } from "framer-motion";
import TornEdge from "../ui/TornEdge.jsx";
import { SparkleRow } from "../ui/Glyphs.jsx";
import { profile } from "../../data/portfolio.js";

/** The terminal "cut out" and stuck on top of the band, with a ragged blue edge. */
function TerminalSticker() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.7, rotate: -14 }}
      whileInView={{ opacity: 1, scale: 1, rotate: -4 }}
      whileHover={{ rotate: 0, scale: 1.03 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ type: "spring", stiffness: 130, damping: 13 }}
      className="pointer-events-auto w-[min(21rem,72vw)] drop-shadow-[0_30px_40px_rgba(77,124,255,0.35)]"
    >
      <div className="cutout bg-volt p-2.5 sm:p-3.5">
        <div className="overflow-hidden rounded-md bg-[#0b1020] text-left">
          <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-2.5">
            <span className="size-2.5 rounded-full bg-[#ff5f57]" />
            <span className="size-2.5 rounded-full bg-[#febc2e]" />
            <span className="size-2.5 rounded-full bg-[#28c840]" />
            <span className="ml-3 font-mono text-[11px] text-faint">~/ujjwal</span>
          </div>
          <div className="px-4 py-3 font-mono text-xs leading-6 sm:px-5 sm:py-4 sm:text-sm sm:leading-7">
            <p>
              <span className="text-volt-soft">$</span> whoami
            </p>
            <p className="text-fg">{profile.name.toLowerCase().replace(/\s+/g, "-")}</p>
            <p>
              <span className="text-volt-soft">$</span> cat focus.txt
            </p>
            <p className="text-fg">web · apps · ideas</p>
            <p>
              <span className="text-volt-soft">$</span> <span className="caret" />
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function Strip() {
  return (
    <div className="flex shrink-0 items-center gap-[0.35em] pr-[0.35em]">
      <span>{profile.name}</span>
      <SparkleRow className="text-[0.42em]" />
      <span className="text-outline text-volt-soft">Developer</span>
      <SparkleRow className="text-[0.42em]" accent={2} />
    </div>
  );
}

/** Black band "torn" into the page with your name scrolling across it. */
export default function NameBand() {
  return (
    <section aria-hidden="true" className="relative my-16 bg-ink md:my-24">
      <TornEdge side="top" />
      <TornEdge side="bottom" />

      <div className="relative overflow-hidden py-20 md:py-24">
        <div className="font-wide flex w-max animate-marquee whitespace-nowrap text-[clamp(4.5rem,13vw,11rem)] uppercase text-fg">
          <Strip />
          <Strip />
        </div>
      </div>

      {/* outside the clipped strip, so the sticker can poke over the torn edges */}
      <div className="pointer-events-none absolute inset-0 z-10 grid place-items-center">
        <TerminalSticker />
      </div>
    </section>
  );
}
