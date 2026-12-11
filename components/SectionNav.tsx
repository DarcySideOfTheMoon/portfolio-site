"use client";

import { useEffect, useState } from "react";

type Item = { id: string; label: string };

/** "On this page" list for case studies; highlights the section being read. */
export function SectionNav({ items }: { items: readonly Item[] }) {
  const [active, setActive] = useState(items[0]?.id ?? "");

  useEffect(() => {
    const sections = items
      .map((i) => document.getElementById(i.id)?.closest("section"))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        const heading = visible[0]?.target.querySelector("h2");
        if (heading?.id) setActive(heading.id);
      },
      // A band across the upper part of the viewport counts as "being read".
      { rootMargin: "-20% 0px -60% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav className="cs-toc" aria-label="On this page">
      <p className="cs-toc__title">On this page</p>
      <ol>
        {items.map((i) => (
          <li key={i.id}>
            <a
              href={`#${i.id}`}
              aria-current={active === i.id ? "location" : undefined}
              className={active === i.id ? "is-active" : undefined}
            >
              {i.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
