import type { Metadata } from "next";
import { caseStudyMetadata } from "@/lib/metadata";
import { CaseStudy, CaseStudySection } from "@/components/CaseStudy";
import { CaseStudyFigure } from "@/components/CaseStudyFigure";

export const metadata: Metadata = caseStudyMetadata(
  "performance-dashboard",
  "Replaced a two-week, engineering-mediated PDF report with on-demand, self-service API analytics for API Product Managers.",
);

const comparison = [
  ["Time to access data", "Approximately two weeks", "On-demand access"],
  ["Reporting format", "Static PDF", "Interactive dashboard"],
  ["Data accessibility", "Engineering-mediated", "Self-service"],
  ["Historical visibility", "Requested reporting periods", "Available historical data"],
  ["Environment comparison", "Manually coordinated reporting", "Sandbox and production comparison"],
  ["Cross-API analysis", "Separate reporting requests", "Integrated comparative analysis"],
  [
    "Engineering dependency",
    "Required for routine reporting",
    "Routine requests no longer required to access dashboard data",
  ],
] as const;

export default function PerformanceDashboardPage() {
  return (
    <CaseStudy
      slug="performance-dashboard"
      title="Performance Intelligence Dashboards"
      summary="From approximately two weeks for a static report to on-demand, self-service API analytics."
      subtitle={
        <>
          <p>Internal Dashboard for Product Owners</p>
          <p>Enterprise B2B</p>
        </>
      }
      belowIntro={
        <CaseStudyFigure
          src="/images/performance-dashboard/b5_final_dashboard.svg"
          alt="Final dashboard showing API performance signals for product decisions"
          caption="Decision-oriented visibility into API performance signals (sample data)"
        />
      }
    >
      <CaseStudySection heading="Summary">
        <ul>
          <li>
            <strong>Role:</strong> Sole designer, embedded with API Product
            Managers and backend engineering
          </li>
          <li>
            <strong>Users:</strong> API Product Managers responsible for API
            health, reliability, and growth
          </li>
          <li>
            <strong>Outcome:</strong> A routine performance report went from
            about two weeks, delivered as a static PDF, to on-demand access in a
            self-service dashboard. This compares the two workflows; it is not
            an instrumented measurement.
          </li>
          <li>
            <strong>Validation:</strong> Interactive prototypes tested with
            Product Managers
          </li>
        </ul>
      </CaseStudySection>

      <CaseStudySection heading="Problem">
        <p>
          Before this dashboard, API Product Managers depended on backend
          engineering teams for basic API usage and performance metrics. They
          emailed a request naming the API and the reporting period, then
          typically waited about two weeks for a static PDF of the requested
          data.
        </p>
        <p>That process created several operational limitations:</p>
        <ul>
          <li>Product Managers could not access current performance data on their own.</li>
          <li>Static reports went out of date as API activity continued.</li>
          <li>Every follow-up question needed another engineering request.</li>
          <li>Comparing performance across environments and time periods was cumbersome.</li>
          <li>Engineering time went to manual reporting instead of platform development.</li>
        </ul>
        <p>
          The challenge was not a lack of data. It was a lack of timely,
          actionable access to that data for the people making product
          decisions.
        </p>
        <CaseStudyFigure
          src="/images/performance-dashboard/b1_raw_data_reality.svg"
          alt="Raw telemetry and logs requiring engineering interpretation"
          caption="Before: routine metrics were locked in telemetry that only engineering could pull and interpret"
        />
      </CaseStudySection>

      <CaseStudySection heading="My role and goal">
        <p>
          As the sole designer embedded with API Product Managers and backend
          engineering, I owned the experience end to end: research, information
          architecture, interaction design, and prototype testing.
        </p>
        <p>
          The goal was to turn raw telemetry into decision-oriented insight that
          Product Managers could reach on demand, while staying technically
          accurate, adding no reporting burden for engineering, and scaling
          with the platform without new maintenance overhead.
        </p>
        <CaseStudyFigure
          src="/images/performance-dashboard/b2_metric_prioritization.svg"
          alt="Prioritized metrics aligned with product decisions"
          caption="Identified signals most relevant to product decision-making"
        />
      </CaseStudySection>

      <CaseStudySection heading="Approach">
        <p>
          I interviewed Product Managers to understand how performance data
          informed roadmap decisions and operational priorities. A clear pattern
          emerged: the logs held extensive detail, but only a small subset of
          signals consistently influenced product decisions.
        </p>
        <p>
          Working closely with engineering, I mapped backend telemetry
          structures to decision-relevant metrics such as request volume, error
          frequency, and trend stability over time.
        </p>
        <CaseStudyFigure
          src="/images/performance-dashboard/b3_data_transformation.svg"
          alt="Transformation from backend telemetry to structured product signals"
          caption="Translated backend telemetry into structured product signals"
        />
        <p>
          Rather than exposing raw logs, I designed a translation layer that
          organized system signals into visual models aligned with product
          reasoning. Time-based views covered daily, weekly, monthly, and
          quarterly intervals, with hit volume and error rates as primary
          indicators and drill-down for deeper investigation.
        </p>
        <CaseStudyFigure
          src="/images/performance-dashboard/b4_wireframe_evolution.svg"
          alt="Evolution of dashboard wireframes for clearer performance signals"
          caption="Iterated dashboard structure to improve signal clarity"
        />
        <p>
          I tested interactive prototypes with Product Managers to refine
          labeling, filtering behavior, and navigation hierarchy. Iterations
          focused on reducing cognitive load while preserving confidence in the
          underlying data.
        </p>
        <p>
          The dashboard used an established enterprise design system that did
          not fully address accessibility for dense, data-heavy views. I
          advocated for a logical keyboard path through filters and dashboard
          sections, established the semantic heading structure where the
          components left it undefined, and introduced keyboard-based jump
          navigation between major regions, treating accessibility as an
          end-to-end interaction responsibility rather than a component
          property.
        </p>
      </CaseStudySection>

      <CaseStudySection heading="Solution">
        <p>
          I designed a self-service performance intelligence experience that
          turned backend telemetry into accessible, decision-oriented analytics
          for API Product Managers. With it, Product Managers can:
        </p>
        <ul>
          <li>Access available API usage and performance metrics on demand.</li>
          <li>
            Explore historical data back to an API&apos;s implementation, where
            that data is available.
          </li>
          <li>Compare usage across sandbox and production environments.</li>
          <li>Compare performance and adoption patterns across multiple APIs.</li>
          <li>
            Investigate trends across reporting periods without requesting a
            new engineering report.
          </li>
          <li>
            Use performance data to inform product planning, adoption
            strategy, and operational decisions.
          </li>
        </ul>
        <p>
          This moved the product experience from reactive, request-based
          reporting to proactive, self-service performance intelligence.
        </p>
      </CaseStudySection>

      <CaseStudySection heading="Impact">
        <p>
          The table compares the reporting workflow before and after the
          dashboard. The two-week baseline describes the previous process;
          on-demand access describes the capability the redesign introduced.
        </p>
        <div
          className="cs-table-wrap"
          role="region"
          aria-label="Before and after comparison"
          tabIndex={0}
        >
          <table className="cs-table">
            <caption className="sr-only">
              Reporting workflow before and after the dashboard
            </caption>
            <thead>
              <tr>
                <th scope="col">Dimension</th>
                <th scope="col">Before</th>
                <th scope="col">After</th>
              </tr>
            </thead>
            <tbody>
              {comparison.map(([dimension, before, after]) => (
                <tr key={dimension}>
                  <th scope="row">{dimension}</th>
                  <td>{before}</td>
                  <td>{after}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <h3 className="case-study__subheading">Delivered capabilities</h3>
        <p>
          On-demand, self-service access to available usage and performance
          data; historical views; sandbox and production comparison; and
          cross-API analysis. Routine reporting no longer has to go through
          engineering.
        </p>
        <h3 className="case-study__subheading">Anticipated benefits</h3>
        <p>
          Earlier identification of performance issues, more evidence-driven
          roadmap discussions, and less engineering time spent on routine
          reporting. These follow from the new workflow but were not formally
          measured.
        </p>
        <CaseStudyFigure
          src="/images/performance-dashboard/b6_impact_narrative.svg"
          alt="Workflow comparison. Before: an email request naming the API and period, engineering prepares the data, and a static PDF arrives in about two weeks, with follow-up questions starting a new request. After: open the dashboard, choose APIs, period and environment, then compare and act, on demand. Labeled as a comparison of workflows, not an instrumented measurement."
          caption="Workflow improvement: about two weeks per static report, replaced by on-demand access. A workflow comparison, not an instrumented measurement."
        />
      </CaseStudySection>

      <CaseStudySection heading="Measurement and limitations">
        <p>
          The redesign removed the need for engineering-mediated access to
          routine performance data. Comprehensive post-launch product
          analytics, however, were not established.
        </p>
        <p>
          As a result, actual adoption rates, reductions in engineering
          reporting requests, satisfaction improvements, and long-term
          operational savings were not formally quantified. The before-and-after
          comparison above describes what changed in the workflow, not
          observed usage.
        </p>
      </CaseStudySection>

      <CaseStudySection heading="What I'd do differently">
        <p>
          If I led this initiative again, I would establish a measurement
          framework during discovery and make product analytics instrumentation
          a launch requirement. The dashboard fundamentally improved access to
          performance intelligence; embedded analytics would have let the team
          evaluate its adoption, usability, operational efficiency, and
          long-term value.
        </p>
        <p>
          I would partner with Product and Engineering to set pre-launch
          baselines and instrument:
        </p>
        <ul>
          <li>Dashboard adoption and active usage</li>
          <li>Time to retrieve actionable performance insights</li>
          <li>Frequency of dashboard visits and repeat usage</li>
          <li>Adoption of filtering and cross-API comparison features</li>
          <li>Usage of sandbox versus production comparisons</li>
          <li>Frequency of manual reporting requests to engineering</li>
          <li>Engineering time spent on reporting-related requests</li>
          <li>User satisfaction and perceived usefulness</li>
        </ul>
        <p>
          I would pair that with a longitudinal research program combining
          behavioral analytics, surveys, and targeted interviews at 1, 3, 6, and
          12 months after launch. It would evaluate feature discoverability,
          user confidence, decision-making effectiveness, and unmet needs, and
          surface opportunities for further improvement.
        </p>
        <p>
          The goal: move beyond validating the initial solution to a
          continuous, evidence-driven product improvement cycle.
        </p>
      </CaseStudySection>
    </CaseStudy>
  );
}
