import { motion } from "framer-motion";
import { ArrowDownRight, Download, FileText } from "lucide-react";
import Button from "../ui/Button.jsx";
import SocialIcons from "../ui/SocialIcons.jsx";
import { Burst, Clover, Sparkle } from "../ui/Glyphs.jsx";
import { profile } from "../../data/portfolio.js";
import { easeOut, withBase } from "../../lib/utils.js";

const LEFT = "PORTF".split("");
const RIGHT = "LIO".split("");

/**
 * The "O" of PORTFOLIO: your ink sketch stands in for the letter, rising
 * above and dipping below the type like the head in the reference cover.
 * Sizes are in em of the big title, so it scales with it.
 */
function Portrait() {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.7, rotate: -6 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{ type: "spring", stiffness: 140, damping: 16, delay: 0.45 }}
      className="absolute left-1/2 top-[-0.34em] ml-[-0.57em] block w-[1.14em]"
    >
      <img
        src={withBase(profile.portrait)}
        alt=""
        width="600"
        height="858"
        decoding="async"
        fetchPriority="high"
        className="block h-auto w-full max-w-none"
      />
      {/* the same eyes, drawn closed, flashed on for a moment every few seconds */}
      <img
        src={withBase(profile.portraitBlink)}
        alt=""
        width="328"
        height="70"
        decoding="async"
        className="animate-blink-eyes absolute left-[22.5%] top-[41.725%] h-auto w-[54.667%] max-w-none opacity-0"
      />
    </motion.span>
  );
}

/** Hand-drawn arrow pointing up at the sketch, with your name beside it. */
function Scribble() {
  return (
    <span className="pointer-events-none absolute left-1/2 top-[1.3em] ml-[-0.3em] flex items-end">
      <svg
        viewBox="0 0 44 96"
        className="h-[max(0.52em,2rem)] w-auto shrink-0"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <motion.path
          d="M41 91c-10 3-19 1-22-7-3-9-3-27-1-45 1-11 2-22 3-33"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 1.1, duration: 0.9, ease: "easeInOut" }}
        />
        <motion.path
          d="M11 17l10-13 9 14"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 1.9, duration: 0.3 }}
        />
      </svg>
      <motion.span
        initial={{ opacity: 0, x: -6 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 2.05, duration: 0.5 }}
        className="-mb-[0.04em] ml-[0.06em] -rotate-3 whitespace-nowrap font-hand normal-case text-[length:max(0.3em,1.15rem)] font-bold leading-none tracking-normal"
      >
        {profile.name}
      </motion.span>
    </span>
  );
}

function Wordmark() {
  const letter = (char, i) => (
    <motion.span
      key={`${char}${i}`}
      className="inline-block"
      initial={{ y: "45%", opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.1 + i * 0.05, ease: easeOut }}
    >
      {char}
    </motion.span>
  );

  return (
    <div
      aria-hidden="true"
      className="font-wide relative flex select-none items-center justify-center uppercase leading-[0.8]"
    >
      {LEFT.map((c, i) => letter(c, i))}
      <span className="relative inline-block h-[0.78em] w-[1.2em] shrink-0">
        <Portrait />
        <Scribble />
      </span>
      {RIGHT.map((c, i) => letter(c, i + LEFT.length + 1))}
    </div>
  );
}

export default function Hero() {
  const year = new Date().getFullYear();

  return (
    <section id="home" aria-labelledby="hero-title" className="relative isolate scroll-mt-24">
      <h1 id="hero-title" className="sr-only">
        {profile.name}, {profile.role.toLowerCase()} portfolio
      </h1>

      {/* the cover: fills the first screen, like the reference poster */}
      <div className="relative flex min-h-svh flex-col justify-center pb-[clamp(2.5rem,5vw,4.5rem)] pt-[clamp(6rem,10vw,8.5rem)]">
        <div className="container-x">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="font-wide mb-[clamp(0.25rem,1vw,0.75rem)] flex items-end justify-between text-[clamp(0.62rem,1.35vw,1.1rem)] uppercase tracking-normal"
          >
            <span>{profile.role}</span>
            <span>{year}</span>
          </motion.div>

          {/* everything below is sized in em of the big title */}
          <div className="text-[clamp(2.2rem,10.65vw,9.6rem)]">
            <Wordmark />

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.6 }}
              className="mt-[max(1.45em,4.75rem)]"
            >
              <div
                aria-hidden="true"
                className="flex items-center justify-center gap-[0.07em] text-[length:max(0.4em,1.25rem)]"
              >
                {[Burst, Sparkle, Clover].map((Glyph, i) => (
                  <Glyph key={i} className="size-[1em] transition-transform duration-500 hover:rotate-90" />
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* work, resume and contact links: bottom-right corner of the cover (centred below on small screens) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.7, ease: easeOut }}
          className="mt-12 lg:absolute lg:inset-x-0 lg:bottom-[clamp(1rem,1.75vw,1.75rem)] lg:mt-0"
        >
          <div className="flex justify-center px-5 lg:justify-end lg:px-[clamp(1.25rem,2vw,2.25rem)]">
            <div className="flex flex-col items-center gap-5 lg:items-start">
              <div className="flex flex-wrap justify-center gap-3">
                <Button href="#projects" icon={ArrowDownRight}>
                  Explore My Work
                </Button>
                {profile.resume ? (
                  <Button
                    href={withBase(profile.resume)}
                    variant="ghost"
                    icon={Download}
                    download={profile.resumeFileName || true}
                  >
                    Download Resume
                  </Button>
                ) : (
                  <Button href="#contact" variant="ghost" icon={FileText}>
                    Request Resume
                  </Button>
                )}
              </div>
              <SocialIcons />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
