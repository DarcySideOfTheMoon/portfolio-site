import Image from "next/image";
import Link from "next/link";
import { Children, isValidElement } from "react";
import { caseStudies, getCaseStudy } from "@/lib/case-studies";
import { SectionNav } from "./SectionNav";

function headingId(heading: string) {
  return `case-study-${heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")}`;
}

const factIcons: Record<string, React.ReactNode> = {
  role: <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 21a8 8 0 0 1 16 0" />,
  people: (
    <path d="M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM2 21v-1a6 6 0 0 1 12 0v1M16 3.1a4 4 0 0 1 0 7.8M22 21v-1a6 6 0 0 0-4-5.6" />
  ),
  check: <path d="M9 12l2 2 4-4M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z" />,
  impact: <path d="M3 17l6-6 4 4 8-8M15 7h6v6" />,
};

function iconFor(label: string) {
  const l = label.toLowerCase();
  if (l.includes("role")) return factIcons.role;
  if (l.includes("validation") || l.includes("status")) return factIcons.check;
  if (l.includes("impact")) return factIcons.impact;
  return factIcons.people;
}

export function CaseStudy({
  slug,
  title,
  summary,
  subtitle,
  belowIntro,
  children,
}: {
  slug: string;
  title: string;
  summary?: string;
  subtitle?: React.ReactNode;
  belowIntro?: React.ReactNode;
  children: React.ReactNode;
}) {
  const study = getCaseStudy(slug);
  const index = caseStudies.findIndex((s) => s.slug === slug);
  const next = caseStudies[(index + 1) % caseStudies.length];
  const toc = Children.toArray(children)
    .filter(
      (c): c is React.ReactElement<{ heading: string }> =>
        isValidElement(c) && c.type === CaseStudySection,
    )
    .map((c) => ({ id: headingId(c.props.heading), label: c.props.heading }));

  return (
    <article className="case-study">
      <header className="cs-hero">
        <div className="cs-hero__inner">
          <div className="cs-hero__text">
            <Link href="/work" className="back-link">
              <span aria-hidden>←</span> Back to work
            </Link>
            <p className="eyebrow">Case study</p>
            <h1 className="cs-hero__title">{title}</h1>
            {summary ? <p className="cs-hero__summary">{summary}</p> : null}
            {subtitle ? <div className="cs-hero__subtitle">{subtitle}</div> : null}
            <ul className="tag-list" aria-label="Topics">
              {study.tags.map((t) => (
                <li key={t} className="tag">
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="cs-hero__media">
            <div className="device">
              <div className="device__screen">
                <Image
                  src={study.thumbnail.src}
                  alt={study.thumbnail.alt}
                  fill
                  loading="eager"
                  fetchPriority="high"
                  sizes="(max-width: 900px) 100vw, 560px"
                />
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="cs-main">
        <dl className="cs-facts">
          {study.facts.map((f) => (
            <div key={f.label} className="cs-facts__item">
              <svg
                viewBox="0 0 24 24"
                width="24"
                height="24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
              >
                {iconFor(f.label)}
              </svg>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>

        {study.prototypes ? (
          <section className="cs-try" aria-labelledby="try-heading">
            <div className="cs-try__compare">
              {[study.prototypes.before, study.prototypes.after].map((p, i) => (
                <a
                  key={p.href}
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cs-try__shot"
                  tabIndex={-1}
                  aria-hidden
                >
                  <Image src={p.image} alt="" fill sizes="(max-width: 900px) 50vw, 320px" />
                  <span className="cs-try__badge">{i === 0 ? "Before" : "After"}</span>
                </a>
              ))}
              <span className="cs-try__arrow" aria-hidden>
                →
              </span>
            </div>
            <div className="cs-try__panel">
              <h2 id="try-heading" className="cs-try__title">
                Try the experience
              </h2>
              <ul className="cs-try__links">
                {[study.prototypes.after, study.prototypes.before].map((p) => (
                  <li key={p.href}>
                    <a href={p.href} target="_blank" rel="noopener noreferrer" className="cs-try__link">
                      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                        <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
                      </svg>
                      <span>
                        <strong>
                          {p.label} <span aria-hidden>↗</span>
                        </strong>
                        <span className="cs-try__desc">{p.description}</span>
                        <span className="sr-only"> (opens in a new tab)</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
              <p className="cs-try__note">
                Interactive prototypes recreated for portfolio demonstration.
                Sample data and representative content illustrate the original
                workflows and design decisions.
              </p>
            </div>
          </section>
        ) : null}

        {study.liveSite ? (
          <section className="cs-try cs-try--single" aria-labelledby="try-heading">
            <div className="cs-try__panel">
              <h2 id="try-heading" className="cs-try__title">
                Try the product
              </h2>
              <ul className="cs-try__links">
                <li>
                  <a href={study.liveSite.href} target="_blank" rel="noopener noreferrer" className="cs-try__link">
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
                    </svg>
                    <span>
                      <strong>
                        {study.liveSite.label} <span aria-hidden>↗</span>
                      </strong>
                      <span className="cs-try__desc">The live product: upload a photo or paste policy text</span>
                      <span className="sr-only"> (opens in a new tab)</span>
                    </span>
                  </a>
                </li>
              </ul>
            </div>
          </section>
        ) : null}

        {belowIntro}

        <div className="cs-body">
          {toc.length ? <SectionNav items={toc} /> : null}
          <div className="case-study__sections">{children}</div>
        </div>

        <nav className="cs-next" aria-label="More work">
          <Link href={next.href} className="cs-next__link">
            <span className="cs-next__label">Next case study</span>
            <span className="cs-next__title">
              {next.title} <span aria-hidden>→</span>
            </span>
          </Link>
          <Link href="/work" className="back-link">
            <span aria-hidden>←</span> All selected work
          </Link>
        </nav>
      </div>
    </article>
  );
}

export function CaseStudySection({
  heading,
  children,
}: {
  heading: string;
  children: React.ReactNode;
}) {
  const id = headingId(heading);
  return (
    <section className="case-study__section" aria-labelledby={id}>
      <h2 className="case-study__heading" id={id}>
        {heading}
      </h2>
      <div className="case-study__prose">{children}</div>
    </section>
  );
}
