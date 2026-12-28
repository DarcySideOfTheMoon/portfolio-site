"use client";

import Image from "next/image";
import Link from "next/link";
import { Fragment, useEffect, useId, useRef, useState } from "react";
import {
  caseStudies,
  projectFilters,
  type CaseStudyData,
} from "@/lib/case-studies";

const ALL = "All";

export function ProjectGrid({
  heading,
  headingLevel = 2,
  studies = caseStudies,
  intro,
  eagerImages = false,
  featured = false,
}: {
  /** Wider two-column layout with each project's outcome up front. */
  featured?: boolean;
  heading: string;
  intro?: React.ReactNode;
  /** Load card images immediately, for pages where the grid is above the fold. */
  eagerImages?: boolean;
  headingLevel?: 1 | 2;
  studies?: readonly CaseStudyData[];
}) {
  const [filter, setFilter] = useState(ALL);
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const [columns, setColumns] = useState(1);
  const triggers = useRef(new Map<string, HTMLButtonElement>());
  const gridRef = useRef<HTMLUListElement>(null);
  const glanceRef = useRef<HTMLDivElement>(null);
  const panelId = useId();
  const headingId = useId();
  const Heading = headingLevel === 1 ? "h1" : "h2";

  // Only offer filters that match at least one of the projects shown.
  const tags = projectFilters.filter((t) =>
    studies.some((s) => s.tags.includes(t)),
  );
  const visible =
    filter === ALL ? studies : studies.filter((s) => s.tags.includes(filter));
  const open = visible.find((s) => s.slug === openSlug) ?? null;

  // With one column (phones) the chosen card itself grows to hold the details.
  // With several, a full-width panel opens directly below the card's row.
  const inline = columns === 1;
  const openIndex = open ? visible.indexOf(open) : -1;
  const panelAfter =
    openIndex < 0 || inline
      ? -1
      : Math.min(
          visible.length - 1,
          Math.floor(openIndex / columns) * columns + columns - 1,
        );

  // Track how many columns the grid currently has.
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const measure = () => {
      const tracks = getComputedStyle(grid)
        .gridTemplateColumns.split(" ")
        .filter(Boolean).length;
      setColumns(Math.max(1, tracks));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(grid);
    return () => observer.disconnect();
  }, []);

  // Bring a newly opened panel into view.
  useEffect(() => {
    if (!openSlug) return;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    glanceRef.current?.scrollIntoView({
      block: "nearest",
      behavior: reduce ? "auto" : "smooth",
    });
  }, [openSlug]);

  function choose(tag: string) {
    setFilter(tag);
    const stillVisible =
      tag === ALL ||
      studies.some((s) => s.slug === openSlug && s.tags.includes(tag));
    if (!stillVisible) setOpenSlug(null);
  }

  function collapse() {
    const slug = openSlug;
    setOpenSlug(null);
    if (slug) triggers.current.get(slug)?.focus();
  }

  return (
    <section
      className={`projects${featured ? " projects--featured" : ""}`}
      aria-labelledby={headingId}
    >
      <div className="projects__head">
        <div>
          <Heading id={headingId} className="projects__title">
            {heading}
          </Heading>
          {intro ? <div className="projects__intro">{intro}</div> : null}
        </div>
        <div
          className="chips"
          role="group"
          aria-label="Filter projects by topic"
        >
          {[ALL, ...tags].map((tag) => {
            const count =
              tag === ALL
                ? studies.length
                : studies.filter((s) => s.tags.includes(tag)).length;
            return (
              <button
                key={tag}
                type="button"
                className="chip chip--filter"
                aria-pressed={filter === tag}
                onClick={() => choose(tag)}
              >
                {tag === ALL ? `All (${count})` : tag}
              </button>
            );
          })}
        </div>
      </div>

      <p className="sr-only" role="status">
        {filter === ALL
          ? `Showing all ${visible.length} projects`
          : `Showing ${visible.length} ${visible.length === 1 ? "project" : "projects"} tagged ${filter}`}
      </p>

      <ul className="project-grid" ref={gridRef}>
        {visible.map((s, i) => {
          const expanded = open?.slug === s.slug;
          return (
            <Fragment key={s.slug}>
              <li
                className={`project-card${expanded ? " project-card--selected" : ""}`}
              >
                <div
                  className={`project-card__thumb${s.cardImageFit === "contain" ? " project-card__thumb--contain" : ""}`}
                >
                  <Image
                    src={s.cardImage ?? s.thumbnail.src}
                    alt=""
                    fill
                    sizes={
                      featured
                        ? "(max-width: 767px) 100vw, 600px"
                        : "(max-width: 700px) 100vw, 360px"
                    }
                    loading={eagerImages ? "eager" : "lazy"}
                  />
                </div>
                <div className="project-card__body">
                  <h3 className="project-card__title">
                    <Link href={s.href}>{s.title}</Link>
                  </h3>
                  {featured && s.outcome ? (
                    <p className="project-card__outcome">
                      <span className="project-card__outcome-label">
                        Outcome
                      </span>
                      {s.outcome}
                    </p>
                  ) : null}
                  {featured ? null : tagList(s.tags)}
                  <p className="project-card__desc">{s.description}</p>
                  {featured ? tagList(s.tags, true) : null}
                  <div className="project-card__actions">
                    <button
                      type="button"
                      className="btn btn--outline btn--sm"
                      aria-expanded={expanded}
                      aria-controls={expanded ? panelId : undefined}
                      ref={(el) => {
                        if (el) triggers.current.set(s.slug, el);
                        else triggers.current.delete(s.slug);
                      }}
                      onClick={() => setOpenSlug(expanded ? null : s.slug)}
                    >
                      At a glance
                      <span className="btn__chevron" aria-hidden />
                      <span className="sr-only">: {s.title}</span>
                    </button>
                    <Link href={s.href} className="btn btn--primary btn--sm">
                      Full case study <span aria-hidden>↗</span>
                      <span className="sr-only">: {s.title}</span>
                    </Link>
                  </div>
                </div>
                {expanded && inline ? (
                  <div
                    id={panelId}
                    ref={glanceRef}
                    className="glance glance--inline"
                    role="region"
                    aria-label={`${s.title} at a glance`}
                  >
                    <GlancePanel study={s} onCollapse={collapse} inline />
                  </div>
                ) : null}
              </li>
              {open && i === panelAfter ? (
                <li className="project-grid__glance">
                  <div
                    id={panelId}
                    ref={glanceRef}
                    className="glance"
                    role="region"
                    aria-label={`${open.title} at a glance`}
                  >
                    <GlancePanel study={open} onCollapse={collapse} />
                  </div>
                </li>
              ) : null}
            </Fragment>
          );
        })}
      </ul>
    </section>
  );
}

function tagList(tags: readonly string[], quiet = false) {
  return (
    <ul
      className={`tag-list${quiet ? " tag-list--quiet" : ""}`}
      aria-label="Topics"
    >
      {tags.map((t) => (
        <li key={t} className="tag">
          {t}
        </li>
      ))}
    </ul>
  );
}

function GlancePanel({
  study,
  onCollapse,
  inline = false,
}: {
  study: CaseStudyData;
  onCollapse: () => void;
  /** Rendered inside the card: skip what the card already shows. */
  inline?: boolean;
}) {
  const Title = inline ? "h4" : "h3";
  const SubTitle = inline ? "h5" : "h4";
  const [role, ...otherFacts] = study.facts;
  return (
    <>
      <div className="glance__head">
        <Title className="glance__title">
          <span className="glance__bolt" aria-hidden>
            ⚡
          </span>
          {inline ? (
            "At a glance"
          ) : (
            <>
              {study.title} <span className="glance__muted">— At a glance</span>
            </>
          )}
        </Title>
        <button type="button" className="link-btn" onClick={onCollapse}>
          Collapse{" "}
          <span className="btn__chevron btn__chevron--up" aria-hidden />
        </button>
      </div>
      <div className="glance__grid">
        {inline ? null : (
          <div className="glance__media">
            <Image
              src={study.cardImage ?? study.thumbnail.src}
              alt={study.thumbnail.alt}
              fill
              sizes="(max-width: 900px) 100vw, 320px"
            />
          </div>
        )}
        <dl className="glance__facts">
          {[role, otherFacts[0]].filter(Boolean).map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
          <div>
            <dt>Outcome</dt>
            <dd>
              <ul className="dot-list">
                {study.outcomes.map((o) => (
                  <li key={o}>{o}</li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>
        {study.reflection ? (
          <div className="glance__reflection">
            <SubTitle>{study.reflection.heading}</SubTitle>
            <ul className="dot-list">
              {study.reflection.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
      <div className="glance__actions">
        {study.prototypes ? (
          <a
            className="btn btn--outline btn--sm"
            href={study.prototypes.after.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            Open prototype <span aria-hidden>↗</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        ) : null}
        {study.liveSite ? (
          <a
            className="btn btn--outline btn--sm"
            href={study.liveSite.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {study.liveSite.label} <span aria-hidden>↗</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        ) : null}
        {inline ? null : (
          <Link className="btn btn--primary btn--sm" href={study.href}>
            Full case study <span aria-hidden>↗</span>
          </Link>
        )}
      </div>
    </>
  );
}
