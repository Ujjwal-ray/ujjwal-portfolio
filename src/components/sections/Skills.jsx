import { motion } from "framer-motion";
import Reveal from "../ui/Reveal.jsx";
import SectionHeading from "../ui/SectionHeading.jsx";
import { skillGroups } from "../../data/portfolio.js";
import { cn, easeOut } from "../../lib/utils.js";

function SkillCard({ skill, number, delay }) {
  // move the glow to wherever the pointer is
  const onPointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - rect.top}px`);
  };

  const initials = skill.name
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2);

  return (
    <motion.li
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay, ease: easeOut }}
      onPointerMove={onPointerMove}
      className="spotlight glass group relative flex items-center gap-3.5 overflow-hidden rounded-2xl p-4 transition-colors duration-300 hover:border-volt/50"
    >
      <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-white/[0.04] ring-1 ring-white/10 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:-rotate-6 group-hover:scale-105">
        {skill.icon ? (
          <img
            src={skill.icon}
            alt=""
            width="28"
            height="28"
            loading="lazy"
            className={cn("size-7", skill.invert && "invert")}
          />
        ) : (
          <span className="font-wide text-sm">{initials}</span>
        )}
      </span>
      <h4 className="min-w-0 truncate font-semibold text-fg">{skill.name}</h4>
      <span className="ml-auto self-start font-mono text-[11px] text-faint transition-colors group-hover:text-volt-soft" aria-hidden="true">
        {String(number).padStart(2, "0")}
      </span>
    </motion.li>
  );
}

export default function Skills() {
  let counter = 0;

  return (
    <section id="skills" aria-labelledby="skills-title" className="relative scroll-mt-24 py-16 md:py-24">
      <div className="container-x">
        <SectionHeading index="02" kicker="Skills & technologies" title="The Toolbox" id="skills-title">
          The languages, frameworks and tools I build with, from the interface to the database.
        </SectionHeading>

        <div className="divide-y divide-line border-y border-line">
          {skillGroups.map((group) => (
            <div key={group.title} className="grid gap-5 py-8 lg:grid-cols-12 lg:gap-10">
              <Reveal className="lg:col-span-3">
                <h3 className="font-wide text-[clamp(1.35rem,2.2vw,1.75rem)] uppercase">{group.title}</h3>
                <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                  {group.items.length} {group.items.length === 1 ? "skill" : "skills"}
                </p>
              </Reveal>
              <ul className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 md:grid-cols-3 lg:col-span-9">
                {group.items.map((skill, i) => {
                  counter += 1;
                  return <SkillCard key={skill.name} skill={skill} number={counter} delay={(i % 3) * 0.06} />;
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
