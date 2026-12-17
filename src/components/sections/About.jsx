import { Layers, Puzzle, Users } from "lucide-react";
import Reveal from "../ui/Reveal.jsx";
import InspectFrame from "../ui/InspectFrame.jsx";
import { about, profile, skills } from "../../data/portfolio.js";
import { withBase } from "../../lib/utils.js";

const ENJOY_ICONS = [Layers, Puzzle, Users];

/** Shown until you add a photo: a monogram with a tiny code card. */
function PortraitPlaceholder() {
  return (
    <div className="@container relative aspect-[4/5] overflow-hidden bg-linear-to-br from-panel to-ink">
      <div className="absolute -left-16 top-6 size-64 rounded-full bg-volt/35 blur-3xl" aria-hidden="true" />
      <div className="absolute -right-16 bottom-10 size-56 rounded-full bg-violet/30 blur-3xl" aria-hidden="true" />
      <span
        aria-hidden="true"
        className="font-wide text-outline absolute inset-x-0 top-[12%] text-center text-[46cqw] text-fg/85"
      >
        {profile.initials}
      </span>
      <div
        aria-hidden="true"
        className="glass absolute inset-x-4 bottom-4 rounded-lg bg-ink/40 p-4 font-mono text-[clamp(10.5px,3.6cqw,13px)] leading-6 text-muted"
      >
        <p>
          <span className="text-violet">const</span> <span className="text-fg">ujjwal</span> = {"{"}
        </p>
        <p className="pl-4">
          loves: [<span className="text-volt-soft">"code"</span>, <span className="text-volt-soft">"ideas"</span>],
        </p>
        <p className="pl-4">
          building: <span className="text-volt-soft">"JalSetu"</span>,
        </p>
        <p className="pl-4">
          learning: <span className="text-volt-soft">"always"</span>,
        </p>
        <p>{"};"}</p>
      </div>
    </div>
  );
}

function Portrait() {
  if (profile.photo) {
    return (
      <img
        src={withBase(profile.photo)}
        alt={`Portrait of ${profile.name}`}
        loading="lazy"
        className="aspect-[4/5] w-full object-cover grayscale-[25%] transition duration-500 hover:grayscale-0"
      />
    );
  }
  return <PortraitPlaceholder />;
}

function MiniHeading({ children }) {
  return <h3 className="font-wide text-[clamp(1.35rem,2.2vw,1.75rem)] uppercase">{children}</h3>;
}

export default function About() {
  const toolkit = about.toolkit.map((name) => skills.find((s) => s.name === name)).filter((s) => s?.icon);

  return (
    <section id="about" aria-labelledby="about-title" className="relative scroll-mt-24 py-16 md:py-24">
      <div className="container-x grid gap-16 lg:grid-cols-12 lg:gap-10">
        {/* Left: the photo inside a DevTools-style selection box */}
        <Reveal className="mx-auto w-full max-w-sm pt-8 lg:col-span-4 lg:mx-0 lg:max-w-none">
          <InspectFrame label={profile.photo ? "img#ujjwal" : "div#ujjwal"}>
            <Portrait />
          </InspectFrame>
        </Reveal>

        {/* Middle: HELLO + about text */}
        <div className="lg:col-span-5">
          <Reveal>
            <p className="kicker flex items-center gap-3">
              <span className="text-volt-soft">01</span>
              <span className="h-px w-10 bg-line" aria-hidden="true" />
              About me
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 id="about-title" className="font-wide mt-5 text-[clamp(3.5rem,9vw,7rem)] uppercase">
              Hello
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="mt-6 space-y-4 leading-relaxed text-muted">
            <p className="font-bold text-fg">{profile.greeting}.</p>
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>

          <Reveal delay={0.15} className="mt-10">
            <MiniHeading>What I enjoy</MiniHeading>
            <ul className="mt-5 grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              {about.enjoys.map((item, i) => {
                const Icon = ENJOY_ICONS[i % ENJOY_ICONS.length];
                return (
                  <li key={item.title} className="glass rounded-xl p-4 transition-colors duration-300 hover:border-volt/40">
                    <Icon className="size-5 text-volt-soft" aria-hidden="true" />
                    <p className="mt-3 text-sm font-semibold text-fg">{item.title}</p>
                    <p className="mt-1 text-sm leading-snug text-muted">{item.text}</p>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>

        {/* Right: toolkit icons + what I'm doing now */}
        <div className="grid gap-12 sm:grid-cols-2 lg:col-span-3 lg:grid-cols-1 lg:content-start lg:pt-24">
          <Reveal delay={0.1}>
            <MiniHeading>Toolkit</MiniHeading>
            <ul className="mt-5 grid w-fit grid-cols-3 gap-3">
              {toolkit.map((skill) => (
                <li
                  key={skill.name}
                  title={skill.name}
                  className="glass grid size-16 place-items-center rounded-xl transition-transform duration-300 hover:-translate-y-1 hover:-rotate-6"
                >
                  <img src={skill.icon} alt={skill.name} width="34" height="34" className={skill.invert ? "invert" : ""} />
                </li>
              ))}
            </ul>
            <a href="#skills" className="mt-4 inline-block font-mono text-xs uppercase tracking-[0.16em] text-volt-soft hover:text-fg">
              See all skills →
            </a>
          </Reveal>

          <Reveal delay={0.15}>
            <MiniHeading>Right now</MiniHeading>
            <ul className="mt-5 space-y-5">
              {about.now.map((item) => (
                <li key={item.title}>
                  <p className="font-wide text-sm">{item.period}</p>
                  <p className="mt-1.5 text-sm font-semibold text-fg">{item.title}</p>
                  <p className="text-sm text-muted">({item.note})</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
