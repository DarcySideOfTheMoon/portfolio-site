"use client";

import { usePathname } from "next/navigation";
import { aboutNavItems, RESUME_URL, workNavItems } from "@/lib/nav";
import { AboutDropdown } from "./AboutDropdown";
import { WorkDropdown } from "./WorkDropdown";

export function HeaderNav() {
  const pathname = usePathname();

  return (
    <nav className="site-nav" aria-label="Primary">
      <WorkDropdown
        key={`work-${pathname}`}
        items={workNavItems}
        active={pathname === "/work" || pathname.startsWith("/work/")}
      />
      <AboutDropdown
        key={`about-${pathname}`}
        items={aboutNavItems}
        active={pathname === "/about"}
      />
      <a
        className="site-nav__link"
        href={RESUME_URL}
        target="_blank"
        rel="noopener noreferrer"
      >
        Résumé <span aria-hidden>↗</span>
        <span className="sr-only"> (PDF, opens in a new tab)</span>
      </a>
    </nav>
  );
}
