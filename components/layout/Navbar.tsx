"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo, useState } from "react";
import { ArrowUpRight, Menu } from "lucide-react";
import { cn } from "@/lib/utils";
import { navLinks, personal } from "@/data/portfolio";
import { useActiveSection } from "@/hooks/useActiveSection";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { MobileNav } from "./MobileNav";


export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const onHome = pathname === "/";

  const sectionIds = useMemo(() => navLinks.map((l) => l.id), []);
  const section = useActiveSection(sectionIds, onHome);
  // Case-study pages belong to the section that lists them.
  const active = onHome
    ? section
    : pathname.startsWith("/projects")
      ? "work"
      : pathname.startsWith("/research")
        ? "research"
        : "";

  return (
    <>
      <header
        id="site-header"
        className="fixed inset-x-0 top-0 z-[80] bg-canvas/95 backdrop-blur-md"
      >
        <div className="shell flex h-[74px] items-center justify-between">
          <Link
            href="/#top"
            aria-label={`${personal.name} — home`}
            className="brand">
            <svg width="41" height="32" viewBox="0 0 56 40" aria-hidden><path fill="currentColor" d="M0 36 15 4h9L9 36zm14 0L29 4h9L23 36zm14 0L43 4h9L37 36z"/></svg>
          </Link>

          <nav aria-label="Sections" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {navLinks.map((link) => {
                const isActive = active === link.id;
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={isActive ? "true" : undefined}
                      className={cn(
                        "block px-3 py-2 text-sm font-medium transition-colors duration-200",
                        isActive
                          ? "underline underline-offset-8 decoration-accent text-fg"
                          : "text-body hover:text-fg"
                      )}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <ThemeToggle />
            <a className="resume-link" href={personal.resumePath}>Résumé <ArrowUpRight size={15}/></a>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              className="grid h-8 w-8 place-items-center rounded-full border border-line text-muted transition-colors hover:text-fg lg:hidden"
            >
              <Menu className="h-4 w-4" aria-hidden />
            </button>
          </div>
        </div>
      </header>

      <MobileNav open={menuOpen} active={active} onClose={() => setMenuOpen(false)} />
    </>
  );
}
