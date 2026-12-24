import Link from "next/link";
import { ArrowDown, ArrowUpRight, Globe2 } from "lucide-react";
import { Sculpture } from "@/components/hero/Sculpture";
import { LocalTime } from "@/components/ui/LocalTime";
import { personal, profileLinks } from "@/data/portfolio";

export function Hero() {
  const lastSpace = personal.name.lastIndexOf(" ");
  return (
    <section id="top" aria-labelledby="hero-heading" className="shell intro">
      <div className="intro-copy">
        <p className="availability"><span />Available for work</p>
        <h1 id="hero-heading">{personal.name.slice(0,lastSpace)}{" "}<br />{personal.name.slice(lastSpace+1)}<span>.</span></h1>
        <p className="intro-description">{personal.introduction}</p>
        <Link href="/#work" className="primary-link">View work <ArrowDown size={17} /></Link>
        <nav
          aria-label="Profiles"
          className="mt-4 grid grid-cols-2 min-[360px]:flex min-[360px]:flex-wrap min-[360px]:gap-x-3 lg:gap-x-6"
        >
          {profileLinks.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1 text-[13px] font-semibold text-body transition-colors hover:text-accent lg:text-sm"
            >
              {label}
              <ArrowUpRight size={14} aria-hidden />
            </a>
          ))}
        </nav>
      </div>
      <div className="location"><Globe2 size={15} strokeWidth={1.6} />{personal.location}<span>/</span><LocalTime timeZone={personal.timeZone} /></div>
      <Sculpture />
    </section>
  );
}
