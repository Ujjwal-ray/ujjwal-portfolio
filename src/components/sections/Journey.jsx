import { Award, BookOpen, Briefcase, GraduationCap } from "lucide-react";
import Reveal from "../ui/Reveal.jsx";
import SectionHeading from "../ui/SectionHeading.jsx";
import { timeline } from "../../data/portfolio.js";

const TYPES = {
  experience: { label: "Experience", icon: Briefcase },
  education: { label: "Education", icon: GraduationCap },
  certification: { label: "Certification", icon: Award },
  learning: { label: "Learning", icon: BookOpen },
};

export default function Journey() {
  return (
    <section id="journey" aria-labelledby="journey-title" className="relative scroll-mt-24 py-16 md:py-24">
      <div className="container-x grid gap-4 lg:grid-cols-12 lg:gap-10">
        <div className="lg:sticky lg:top-32 lg:col-span-5 lg:self-start">
          <SectionHeading index="04" kicker="Education & experience" title="The Journey" id="journey-title" size="md">
            Where I've studied, what I've worked on, and the milestones along the way.
          </SectionHeading>
        </div>

        <ol className="relative ml-4 border-l border-line lg:col-span-7 lg:ml-0">
          {timeline.map((item, i) => {
            const type = TYPES[item.type] ?? TYPES.learning;
            const Icon = type.icon;
            return (
              <Reveal as="li" key={`${item.title}-${i}`} delay={i * 0.05} className="relative pb-10 pl-10 last:pb-0">
                <span className="absolute -left-[18px] top-1 grid size-9 place-items-center rounded-full border border-volt/50 bg-paper text-volt-soft shadow-[0_0_20px_-4px_rgba(77,124,255,0.7)]">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <div className="glass rounded-2xl p-6 transition-colors duration-300 hover:border-volt/40">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono text-xs uppercase tracking-[0.14em] text-volt-soft">{item.period}</span>
                    <span className="rounded-full border border-line px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted">
                      {type.label}
                    </span>
                    {item.highlight && (
                      <span className="rounded-full bg-linear-to-r from-volt/25 to-violet/25 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-fg ring-1 ring-volt/40">
                        {item.highlight}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-3 text-xl font-bold text-fg">{item.title}</h3>
                  <p className="text-sm text-muted">{item.org}</p>
                  <p className="mt-3 leading-relaxed text-muted">{item.description}</p>
                </div>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
