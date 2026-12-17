import SectionHeading from "../ui/SectionHeading.jsx";
import ProjectCard from "../projects/ProjectCard.jsx";
import { projects } from "../../data/portfolio.js";

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="relative scroll-mt-24 py-16 md:py-24">
      <div className="container-x">
        <SectionHeading index="03" kicker="Selected projects" title="The Work" id="projects-title">
          Things I've built and am building. Each one taught me something new.
        </SectionHeading>

        <div className="grid gap-x-10 gap-y-20 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
