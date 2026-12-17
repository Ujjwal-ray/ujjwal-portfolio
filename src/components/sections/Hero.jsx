import { motion } from "framer-motion";
import { ArrowDownRight, Download, FileText } from "lucide-react";
import Button from "../ui/Button.jsx";
import SocialIcons from "../ui/SocialIcons.jsx";
import { SparkleRow } from "../ui/Glyphs.jsx";
import { useTypewriter } from "../../hooks/useTypewriter.js";
import { profile } from "../../data/portfolio.js";
import { easeOut, withBase } from "../../lib/utils.js";

const LEFT = "PORTF".split("");
const RIGHT = "LIO".split("");

/** The "O" of PORTFOLIO: your photo (or monogram) in a spinning ring. */
function Badge() {
  return (
    <motion.span
      initial={{ scale: 0, rotate: -120 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ type: "spring", stiffness: 140, damping: 14, delay: 0.45 }}
      className="relative mx-[0.03em] inline-grid size-[0.78em] shrink-0 place-items-center rounded-full"
    >
      {/* thick ring so it still reads as the letter O */}
      <span className="absolute inset-0 rounded-full border-[0.12em] border-fg" />
      <span className="absolute inset-[0.15em] overflow-hidden rounded-full">
        <span className="absolute inset-[-40%] animate-spin-slow bg-[conic-gradient(from_0deg,var(--color-volt),var(--color-violet),var(--color-volt-soft),var(--color-volt))]" />
        {profile.photo ? (
          <img
            src={withBase(profile.photo)}
            alt=""
            className="absolute inset-[0.03em] size-[calc(100%-0.06em)] rounded-full object-cover"
          />
        ) : (
          <span className="absolute inset-[0.03em] grid place-items-center rounded-full bg-paper">
            <span className="font-wide text-[0.155em] tracking-tight text-fg">{profile.initials}</span>
          </span>
        )}
      </span>
    </motion.span>
  );
}

/** Hand-drawn arrow + note under the badge, like the scribble in the reference. */
function Scribble() {
  return (
    <span className="pointer-events-none absolute left-1/2 top-full mt-[0.06em] flex -translate-x-[18%] items-start gap-1 text-volt-soft">
      <svg viewBox="0 0 40 60" className="h-[max(0.42em,2.2rem)] w-auto" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <motion.path
          d="M24 57c-9-6-12-15-6-24 5-8 4-18-4-28"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 1.1, duration: 0.9, ease: "easeInOut" }}
        />
        <motion.path
          d="M7 9l7-6 5 9"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 1.9, duration: 0.3 }}
        />
      </svg>
      <motion.span
        initial={{ opacity: 0, x: -6 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 2.05, duration: 0.5 }}
        className="mt-[max(0.2em,0.9rem)] -rotate-6 whitespace-nowrap font-hand text-[length:max(0.14em,1.05rem)] font-bold leading-none tracking-normal"
      >
        that's me!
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
      className="font-wide relative flex select-none items-center justify-center text-[clamp(2.3rem,11.2vw,10.1rem)] uppercase leading-[0.8]"
    >
      {LEFT.map((c, i) => letter(c, i))}
      <span className="relative inline-grid">
        <Badge />
        <Scribble />
      </span>
      {RIGHT.map((c, i) => letter(c, i + LEFT.length + 1))}
    </div>
  );
}

export default function Hero() {
  const typed = useTypewriter(profile.roles);
  const year = new Date().getFullYear();

  return (
    <section id="home" aria-labelledby="hero-title" className="relative isolate scroll-mt-24 pb-8 pt-28 md:pb-12 md:pt-36">
      {/* soft blue glow behind the title */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-24 -z-10 h-[36rem] w-[min(90rem,140vw)] -translate-x-1/2 bg-[radial-gradient(closest-side,rgb(77_124_255/0.16),transparent)]"
      />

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

        <Wordmark />

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
        >
          <SparkleRow className="mt-[clamp(4.5rem,9vw,8rem)] justify-center text-xl md:text-2xl" />
        </motion.div>

        <div className="mt-14 grid items-end gap-12 md:mt-20 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6, ease: easeOut }}
              className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-sm text-fg"
            >
              <span className="size-2 rounded-full bg-volt shadow-[0_0_12px_2px_rgba(77,124,255,0.8)]" aria-hidden="true" />
              {profile.greeting}
              <motion.span
                role="img"
                aria-label="waving hand"
                className="inline-block origin-[70%_70%]"
                initial={{ rotate: 0 }}
                animate={{ rotate: [0, 18, -8, 18, -4, 0] }}
                transition={{ delay: 1.4, duration: 1.4 }}
                whileHover={{ rotate: [0, 18, -8, 18, 0] }}
              >
                👋
              </motion.span>
            </motion.p>

            <motion.h1
              id="hero-title"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8, ease: easeOut }}
              className="mt-6 text-[clamp(2.4rem,5.4vw,4.6rem)] font-extrabold leading-[0.98] tracking-tight [font-stretch:112%]"
            >
              {profile.headline} <span className="text-gradient">{profile.headlineAccent}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.6 }}
              className="mt-6 font-mono text-[clamp(1rem,1.7vw,1.2rem)] text-muted"
            >
              <span className="sr-only">Roles: {profile.roles.join(", ")}.</span>
              <span aria-hidden="true">
                <span className="text-volt-soft">~/ujjwal $</span> <span className="text-fg">{typed}</span>
                <span className="caret" />
              </span>
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8, ease: easeOut }}
            className="lg:col-span-5"
          >
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs uppercase tracking-[0.16em] text-volt-soft">
              {profile.subtitle.map((part, i) => (
                <span key={part} className="flex items-center gap-3">
                  {part}
                  {i < profile.subtitle.length - 1 && <span className="text-faint">|</span>}
                </span>
              ))}
            </p>
            <p className="mt-5 text-lg leading-relaxed text-muted">{profile.intro}</p>

            <div className="mt-8 flex flex-wrap gap-3">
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

            <SocialIcons className="mt-8" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
