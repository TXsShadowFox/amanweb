import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { WorkCard } from "@/components/projects/WorkCard";
import { projects } from "@/data/portfolio";

const FEATURED = projects.filter((p) => p.featured);

export function Work() {
  return (
    <section id="work" aria-labelledby="work-heading" className="section">
      <div className="shell">
        <SectionHeading
          id="work-heading"
          title="Selected work"
          action={
            <Link href="/projects" className="mono-link">
              All projects ({projects.length})
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          }
        />

        <ul className="grid list-none gap-x-6 gap-y-14 sm:grid-cols-2">
          {FEATURED.map((project, i) => (
            <Reveal as="li" key={project.id} delay={(i % 2) * 0.08}>
              <WorkCard project={project} />
            </Reveal>
          ))}
        </ul>


      </div>
    </section>
  );
}
