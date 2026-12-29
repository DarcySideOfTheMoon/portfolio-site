import type { Metadata } from "next";
import Link from "next/link";
import { ProjectGrid } from "@/components/ProjectGrid";
import { CONTACT_EMAIL, LINKEDIN_URL, RESUME_URL } from "@/lib/nav";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const focusItems = [
  {
    title: "Developer platforms",
    detail: "APIs, fintech and enterprise UX",
    icon: "bars",
  },
  {
    title: "Accessibility and governance",
    detail: "Inclusive design and least-privilege access",
    icon: "people",
  },
  {
    title: "Systems thinking",
    detail: "Scalable design architecture",
    icon: "layers",
  },
  {
    title: "Engineering collaboration",
    detail: "Implementation-aware design",
    icon: "code",
  },
] as const;

const icons = {
  bars: <path d="M5 20V14M10 20V9M15 20V12M20 20V4" />,
  layers: <path d="M12 3 2 8l10 5 10-5-10-5ZM2 13l10 5 10-5M2 17.5l10 5 10-5" />,
  people: (
    <path d="M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM2 21v-1a6 6 0 0 1 12 0v1M16 3.1a4 4 0 0 1 0 7.8M22 21v-1a6 6 0 0 0-4-5.6" />
  ),
  code: <path d="m8 6-6 6 6 6M16 6l6 6-6 6" />,
};

export default function HomePage() {
  return (
    <div className="home">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero__inner">
          <p className="eyebrow">
            Fintech · Developer platforms · Accessibility
          </p>
          <h1 id="hero-title" className="hero__title">
            I make complex technology remarkably usable.
          </h1>
          <p className="hero__lead">
            Senior Product Designer specializing in developer platforms, fintech,
            enterprise SaaS, and accessible design systems. My experience at
            American Express and AWS combines systems thinking,
            research-informed strategy, and engineering-aware design.
          </p>
          <div className="hero__actions">
            <a href="#selected-work" className="btn btn--primary">
              View my work <span aria-hidden>↓</span>
            </a>
            <a
              href={RESUME_URL}
              className="btn btn--ghost-light"
              target="_blank"
              rel="noopener noreferrer"
            >
              View résumé <span aria-hidden>↗</span>
              <span className="sr-only"> (PDF, opens in a new tab)</span>
            </a>
            <Link href="/about" className="btn btn--ghost-light">
              About me
            </Link>
          </div>
          <p className="hero__contact">
            <span>Get in touch:</span>
            <a href={`mailto:${CONTACT_EMAIL}`}>Email</a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn <span aria-hidden>↗</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </p>
        </div>
      </section>

      <div className="page-wrap">
        <ul className="focus-strip" aria-label="What I focus on">
          {focusItems.map((f) => (
            <li key={f.title} className="focus-strip__item">
              <svg
                className="focus-strip__icon"
                viewBox="0 0 24 24"
                width="26"
                height="26"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
              >
                {icons[f.icon]}
              </svg>
              <span>
                <strong>{f.title}</strong>
                <span className="focus-strip__detail">{f.detail}</span>
              </span>
            </li>
          ))}
        </ul>

        <div id="selected-work" className="anchor-target">
          <ProjectGrid heading="Selected work" featured />
        </div>
      </div>
    </div>
  );
}
