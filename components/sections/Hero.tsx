import Link from "next/link";
import { ArrowDown, ArrowUpRight, Globe2 } from "lucide-react";
import { Sculpture } from "@/components/hero/Sculpture";
import { LocalTime } from "@/components/ui/LocalTime";
import { personal } from "@/data/portfolio";

export function Hero() {
  const lastSpace = personal.name.lastIndexOf(" ");
  return (
    <section id="top" aria-labelledby="hero-heading" className="shell intro">
      <div className="intro-copy">
        <p className="availability"><span />Available for work</p>
        <h1 id="hero-heading">{personal.name.slice(0,lastSpace)}{" "}<br />{personal.name.slice(lastSpace+1)}<span>.</span></h1>
        <p className="intro-description">{personal.introduction}</p>
        <div className="flex items-center gap-7">
          <Link href="/#work" className="primary-link">View work <ArrowDown size={17} /></Link>
          <a href={personal.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold hover:underline underline-offset-4">GitHub <ArrowUpRight size={16} /></a>
        </div>
      </div>
      <div className="location"><Globe2 size={15} strokeWidth={1.6} />{personal.location}<span>/</span><LocalTime timeZone={personal.timeZone} /></div>
      <Sculpture />
    </section>
  );
}
