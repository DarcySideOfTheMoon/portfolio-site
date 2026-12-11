import Link from "next/link";
import { ProjectGrid } from "@/components/ProjectGrid";

const focusItems = [
  {
    title: "Fintech and platform UX",
    detail: "Open Banking, developer platforms, dashboards",
    icon: "bars",
  },
  {
    title: "Accessibility and governance",
    detail: "Least-privilege access, inclusive design",
    icon: "people",
  },
  {
    title: "Systems thinking",
    detail: "Scalable design architecture",
    icon: "layers",
  },
  {
    title: "Implementation-aware",
    detail: "Engineering constraints from day one",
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
            Senior Product Designer · Fintech · Accessibility · Systems thinking
          </p>
          <h1 id="hero-title" className="hero__title">
            Product design for clarity and momentum.
          </h1>
          <p className="hero__lead">
            I design product experiences that make complex systems clearer, faster,
            and easier to use. My background spans fintech, developer platform UX,
            onboarding, dashboards, governance, and accessibility. I work closely
            with engineers and product teams to untangle complexity and create
            experiences that balance user needs with business and technical
            constraints.
          </p>
          <div className="hero__actions">
            <a href="#my-work" className="btn btn--primary">
              View my work <span aria-hidden>↓</span>
            </a>
            <Link href="/about" className="btn btn--ghost-light">
              About me
            </Link>
          </div>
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

        <div id="my-work" className="anchor-target">
          <ProjectGrid heading="My work" />
        </div>
      </div>
    </div>
  );
}
