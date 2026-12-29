"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useRef, useState } from "react";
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
  const triggers = useRef(new Map<string, HTMLButtonElement>());
  const panelId = useId();
  const headingId = useId();
  const Heading = headingLevel === 1 ? "h1" : "h2";
  const CardTitle = headingLevel === 1 ? "h2" : "h3";

  // Only offer filters that match at least one of the projects shown.
  const tags = projectFilters.filter((t) =>
    studies.some((s) => s.tags.includes(t)),
  );
  const visible =
    filter === ALL ? studies : studies.filter((s) => s.tags.includes(filter));
  const open = visible.find((s) => s.slug === openSlug) ?? null;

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

      <ul className="project-grid">
        {visible.map((s) => {
          const expanded = open?.slug === s.slug;
          return (
            <li
              key={s.slug}
              className={`project-card${expanded ? " project-card--selected" : ""}`}
            >
              <div className="project-card__thumb">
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
                <CardTitle className="project-card__title">
                  <Link href={s.href}>{s.title}</Link>
                </CardTitle>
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
              {expanded ? (
                <div
                  id={panelId}
                  className="glance"
                  role="region"
                  aria-label={`${s.title} at a glance`}
                >
                  <GlancePanel
                    study={s}
                    onCollapse={collapse}
                    level={headingLevel === 1 ? 3 : 4}
                  />
                </div>
              ) : null}
            </li>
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
  level,
}: {
  study: CaseStudyData;
  onCollapse: () => void;
  /** Heading level for "At a glance"; one below the card title. */
  level: 3 | 4;
}) {
  const Title = level === 3 ? "h3" : "h4";
  const SubTitle = level === 3 ? "h4" : "h5";
  const [role, ...otherFacts] = study.facts;
  return (
    <>
      <div className="glance__head">
        <Title className="glance__title">
          <span className="glance__bolt" aria-hidden>
            ⚡
          </span>
          At a glance
        </Title>
        <button type="button" className="link-btn" onClick={onCollapse}>
          Collapse{" "}
          <span className="btn__chevron btn__chevron--up" aria-hidden />
        </button>
      </div>
      <div className="glance__grid">
        <dl className="glance__facts">
          {[role, ...otherFacts.slice(0, 2)].filter(Boolean).map((f) => (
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
      </div>
    </>
  );
}
