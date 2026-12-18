import { motion } from "framer-motion";
import { ExternalLink, Lock } from "lucide-react";
import Button from "../ui/Button.jsx";
import ProjectPreview from "./ProjectPreview.jsx";
import { GithubIcon } from "../ui/BrandIcons.jsx";
import { Seal } from "../ui/Glyphs.jsx";
import { easeOut, withBase } from "../../lib/utils.js";

const TILTS = [-2.2, 1.6, -1.2, 2];

export default function ProjectCard({ project, index }) {
  const tilt = TILTS[index % TILTS.length];

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.75, delay: (index % 3) * 0.1, ease: easeOut }}
      className="group flex flex-col"
    >
      {/* the polaroid: tilted, straightens when you hover */}
      <div
        style={{ "--tilt": `${tilt}deg` }}
        className="relative rotate-[var(--tilt)] rounded-[3px] bg-polaroid p-3 pb-5 shadow-[0_30px_50px_-26px_rgba(0,0,0,0.45)] transition-[rotate,translate] duration-500 ease-out group-hover:-translate-y-2 group-hover:rotate-0"
      >
        {/* tape */}
        <span
          aria-hidden="true"
          className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 -rotate-3 bg-volt-soft/45 shadow-sm"
        />

        {project.featured && (
          <span className="absolute -right-5 -top-5 z-10 grid size-20 rotate-12 place-items-center">
            <Seal className="absolute inset-0 size-full text-volt drop-shadow-lg" />
            <span className="relative font-mono text-[9px] font-bold uppercase leading-tight tracking-wider text-white">
              Featured
            </span>
          </span>
        )}

        <div className="on-dark relative aspect-[4/3] overflow-hidden rounded-[2px] bg-ink">
          {project.image ? (
            <img
              src={withBase(project.image)}
              alt={`Screenshot of ${project.title}`}
              loading="lazy"
              className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          ) : (
            <ProjectPreview project={project} />
          )}
          {project.status && (
            <span className="absolute right-3 top-11 rounded-full bg-ink/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-volt-soft ring-1 ring-volt/40">
              ● {project.status}
            </span>
          )}
        </div>

        <div className="mt-4 flex items-baseline justify-between gap-3 px-1">
          <h3 className="font-hand text-[2rem] font-bold leading-none text-pen">{project.title}</h3>
          {project.date && <p className="shrink-0 font-hand text-xl leading-none text-pen/60">{project.date}</p>}
        </div>
        <p className="mt-1 px-1 font-mono text-[11px] uppercase tracking-wider text-pen/60">{project.tagline}</p>
      </div>

      {/* details, under the polaroid */}
      <div className="mt-8 flex flex-1 flex-col px-1">
        <p className="leading-relaxed text-muted">{project.description}</p>

        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies used">
          {project.tech.map((t) => (
            <li key={t} className="rounded-full border border-line bg-white/50 px-3 py-1 font-mono text-[11px] text-volt-soft">
              {t}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap gap-3 pt-7">
          {project.live ? (
            <Button href={project.live} external icon={ExternalLink} className="px-5 py-3">
              Live Demo
            </Button>
          ) : (
            <Button icon={ExternalLink}>Demo soon</Button>
          )}

          {project.githubPrivate ? (
            <Button icon={Lock} iconPosition="start" title="The code for this project is private">
              Private repo
            </Button>
          ) : project.github ? (
            <Button href={project.github} external variant="ghost" icon={GithubIcon} iconPosition="start" className="px-5 py-3">
              GitHub
            </Button>
          ) : (
            <Button icon={GithubIcon} iconPosition="start">
              Code soon
            </Button>
          )}
        </div>
      </div>
    </motion.article>
  );
}
