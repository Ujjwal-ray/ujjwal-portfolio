import Reveal from "../ui/Reveal.jsx";
import InspectFrame from "../ui/InspectFrame.jsx";
import { about, profile, skills, timeline } from "../../data/portfolio.js";
import { withBase } from "../../lib/utils.js";

/** Shown until you add a photo: a monogram with a tiny code card. */
function PortraitPlaceholder() {
  return (
    <div className="on-dark @container relative aspect-[4/5] overflow-hidden bg-linear-to-br from-panel to-ink">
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
        className="aspect-[4/5] w-full object-cover"
      />
    );
  }
  return <PortraitPlaceholder />;
}

/** EDUCATION / SKILLS / EXPERIENCE: the wide black headings from the reference. */
function SubHeading({ children }) {
  return <h3 className="font-wide text-[clamp(1.9rem,3.3vw,2.9rem)] uppercase leading-none">{children}</h3>;
}

export default function About() {
  const toolkit = about.toolkit.map((name) => skills.find((s) => s.name === name)).filter((s) => s?.icon);
  const education = timeline.filter((t) => t.type === "education").slice(0, 2);
  const experience = timeline.filter((t) => t.type === "experience");

  return (
    <section id="about" aria-labelledby="about-title" className="relative scroll-mt-24 py-16 md:py-24">
      <div className="container-x grid gap-16 lg:grid-cols-12 lg:items-start lg:gap-10">
        {/* Left: you, inside the selection box */}
        <Reveal className="mx-auto w-full max-w-[20rem] lg:col-span-3 lg:mx-0 lg:max-w-none lg:pt-20">
          <InspectFrame>
            <Portrait />
          </InspectFrame>
        </Reveal>

        {/* Middle: HELLO, about text, education */}
        <div className="lg:col-span-5 lg:col-start-5">
          <Reveal>
            <h2 id="about-title" className="font-wide text-[clamp(3.5rem,8vw,6.25rem)] uppercase leading-[0.85]">
              Hello
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="mt-8 space-y-5 text-[1.05rem] leading-snug text-fg/90">
            <p className="font-bold text-fg">{profile.greeting}.</p>
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>

          <Reveal delay={0.15} className="mt-12">
            <SubHeading>Education</SubHeading>
            <ul className="mt-7 space-y-6">
              {education.map((item) => (
                <li key={item.title}>
                  <p className="font-bold text-fg">{item.title}</p>
                  <p className="mt-2 text-fg/85">
                    {item.org} <span className="text-faint">|</span> {item.period.replace("·", "–")}
                  </p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Right: skills + experience */}
        <div className="grid gap-14 sm:grid-cols-2 lg:col-span-3 lg:col-start-10 lg:grid-cols-1 lg:content-start">
          <Reveal delay={0.1}>
            <SubHeading>Skills</SubHeading>
            <ul className="mt-7 grid w-fit grid-cols-3 gap-4">
              {toolkit.map((skill) => (
                <li
                  key={skill.name}
                  title={skill.name}
                  className="grid size-[4.75rem] place-items-center rounded-[1.1rem] bg-white shadow-[0_10px_24px_-14px_rgba(0,0,0,0.45)] ring-1 ring-fg/10 transition-transform duration-300 hover:-translate-y-1 hover:-rotate-6"
                >
                  <img src={skill.icon} alt={skill.name} width="44" height="44" className={skill.invert ? "invert" : ""} />
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.15}>
            <SubHeading>Experience</SubHeading>
            <ul className="mt-7 space-y-7">
              {experience.map((item) => (
                <li key={item.title}>
                  <p className="font-wide text-[1.3rem] leading-none">{item.period.replace("·", "–")}</p>
                  <p className="mt-2.5 font-bold text-fg">{item.title}</p>
                  <p className="mt-1.5 text-fg/85">({item.org})</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
