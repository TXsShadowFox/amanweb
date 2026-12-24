import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { getProject, moreProjectIds, projects, type Project } from "@/data/portfolio";

const MORE = moreProjectIds
  .map(getProject)
  .filter((project): project is Project => project !== undefined);

export function MoreProjects() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="section">
      <div className="shell">
        <SectionHeading
          id="projects-heading"
          title="More projects"
          action={
            <Link href="/projects" className="mono-link">
              All {projects.length} projects
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          }
        />

        <ul className="divide-y divide-line border-y border-line">
          {MORE.map((project, i) => (
            <Reveal as="li" key={project.id} delay={Math.min(i * 0.05, 0.2)}>
              <Link href={`/projects/${project.id}`} className="group flex items-center gap-4 py-6 hover:text-accent">
                <span className="hidden w-48 font-mono text-xs text-muted md:block">{project.category}</span>
                <span className="flex-1 text-lg font-medium tracking-tight sm:text-2xl">{project.title}</span>
                <span className="font-mono text-xs text-muted">{project.year}</span>
                <ArrowUpRight size={19} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
