/**
 * Single source of truth for project cards, "At a glance" panels and case study
 * headers. Every fact here comes from the case study pages themselves; add a field
 * only when the underlying content exists.
 */

export type Fact = { label: string; value: string };

export type Prototype = { href: string; label: string; description: string; image: string };

export type CaseStudyData = {
  slug: string;
  href: string;
  title: string;
  /** Short card description. */
  description: string;
  /** One-line headline result for featured project cards. */
  outcome?: string;
  tags: readonly string[];
  /** Case study hero image (also the fallback card image). */
  thumbnail: { src: string; alt: string };
  /** Tighter, larger-scale crop for project cards and "At a glance". */
  cardImage?: string;
  /** Facts strip on the case study page, and the "At a glance" panel. */
  facts: readonly Fact[];
  /** Outcome bullets for the "At a glance" panel. */
  outcomes: readonly string[];
  /** Optional reflection for the "At a glance" panel. */
  reflection?: { heading: string; points: readonly string[] };
  prototypes?: { before: Prototype; after: Prototype };
  /** External live product link, for projects without prototypes. */
  liveSite?: { href: string; label: string };
  group: "selected" | "independent";
};

export const caseStudies: readonly CaseStudyData[] = [
  {
    slug: "api-onboarding",
    href: "/work/api-onboarding",
    title: "API Partner Onboarding",
    description:
      "Structured a legacy Open Banking onboarding path into progressive intake—less manual coordination, faster time to integration.",
    outcome: "Onboarding: about 90 days to an estimated 3–4 weeks",
    tags: ["Developer platform", "Enterprise B2B", "Onboarding"],
    thumbnail: {
      src: "/images/api-onboarding/prototype-after.jpg",
      alt: "The redesigned API Partner Onboarding sign-up step, with a four-step progress bar and a technical checklist.",
    },
    cardImage: "/images/api-onboarding/card.jpg",
    facts: [
      { label: "My role", value: "Senior product designer, embedded with the partner API platform team" },
      { label: "Scope", value: "2 product-owner partners, about 15 API teams" },
      { label: "Validation", value: "Prototype testing with 15–20 participants" },
      { label: "Estimated impact", value: "Onboarding from about 90 days to an estimated 3–4 weeks" },
    ],
    outcomes: [
      "Cycle time from about 90 days to an estimated 3–4 weeks",
      "Product Manager coordination down an estimated 65–75%",
      "Estimates from product-owner self-reports",
    ],
    reflection: {
      heading: "What I'd do differently",
      points: [
        "Bring measurement to engineering leadership early",
        "Make stage timestamps a launch requirement",
      ],
    },
    prototypes: {
      after: {
        href: "/prototypes/api-onboarding/after.html",
        label: "Explore the After Experience",
        description: "The staged, saved onboarding workflow, with sample data",
        image: "/images/api-onboarding/prototype-after.jpg",
      },
      before: {
        href: "/prototypes/api-onboarding/before.html",
        label: "Explore the Before Experience",
        description: "The legacy wiki intake form",
        image: "/images/api-onboarding/prototype-before.jpg",
      },
    },
    group: "selected",
  },
  {
    slug: "performance-dashboard",
    href: "/work/performance-dashboard",
    title: "Performance Intelligence Dashboards",
    description:
      "Turned backend telemetry into self-service analytics so API Product Managers could explore usage and performance without requesting engineering reports.",
    outcome:
      "From approximately two weeks for a static report to on-demand, self-service API analytics",
    tags: ["Data visualization", "Developer platform", "Enterprise B2B"],
    thumbnail: {
      src: "/images/performance-dashboard/prototype-after.jpg",
      alt: "The API Performance dashboard, showing latency, total requests and error rate cards above trend charts.",
    },
    cardImage: "/images/performance-dashboard/card.jpg",
    facts: [
      { label: "My role", value: "Sole designer, embedded with API Product Managers and backend engineering" },
      { label: "Users", value: "API Product Managers" },
      { label: "Validation", value: "Interactive prototypes tested with Product Managers" },
      { label: "Workflow impact", value: "About two weeks for a static PDF, replaced by on-demand dashboard access" },
    ],
    outcomes: [
      "Report access from about two weeks for a static PDF to on demand",
      "Self-service sandbox vs production and cross-API comparison",
      "A workflow comparison: post-launch analytics were not established",
    ],
    reflection: {
      heading: "What I'd do differently",
      points: [
        "Make product analytics instrumentation a launch requirement",
        "Set pre-launch baselines and research at 1, 3, 6 and 12 months",
      ],
    },
    prototypes: {
      after: {
        href: "/prototypes/performance-dashboard/after.html",
        label: "Explore the After Experience",
        description: "The self-service performance dashboard, with sample data",
        image: "/images/performance-dashboard/prototype-after.jpg",
      },
      before: {
        href: "/prototypes/performance-dashboard/before.html",
        label: "Explore the Before Experience",
        description: "The paginated API performance log, with analytics requested by email",
        image: "/images/performance-dashboard/prototype-before.jpg",
      },
    },
    group: "selected",
  },
  {
    slug: "rbac-governance",
    href: "/work/rbac-governance",
    title: "Enterprise Governance & RBAC",
    description:
      "Designed a customer-managed RBAC experience with transparent permissions and preventative ownership safeguards, reducing dependency on engineering for routine access administration.",
    outcome: "Engineering-mediated access → Customer self-service",
    tags: ["Governance", "Developer platform", "Enterprise B2B"],
    thumbnail: {
      src: "/images/rbac-governance/prototype-after.jpg",
      alt: "The Access & Roles console, introducing Principal, Steward and Observer roles.",
    },
    cardImage: "/images/rbac-governance/card.jpg",
    facts: [
      { label: "My role", value: "Product designer embedded with platform engineering, security, and product leadership" },
      { label: "Solution", value: "Customer-managed access with three defined roles: Principal, Steward, and Observer" },
      { label: "Validation", value: "Task-based usability studies" },
      { label: "Workflow impact", value: "Routine personnel changes moved from engineering email requests to customer self-service" },
    ],
    outcomes: [
      "Routine personnel management shifted from engineering-mediated requests to customer self-service",
      "Governance: two-Principal redundancy supporting ownership continuity",
      "A change in product capability, not an instrumented measurement",
    ],
    reflection: {
      heading: "What I'd do differently",
      points: [
        "Make analytics instrumentation a launch requirement",
        "Track provisioning, autonomy, and governance from pre-launch baselines",
      ],
    },
    prototypes: {
      after: {
        href: "/prototypes/rbac-governance/after.html",
        label: "Explore the After Experience",
        description: "The redesigned Access & Roles console: add members, the two-Principal safeguard, an access matrix and role previews",
        image: "/images/rbac-governance/prototype-after.jpg",
      },
      before: {
        href: "/prototypes/rbac-governance/before.html",
        label: "Explore the Before Experience",
        description: "The legacy access management console",
        image: "/images/rbac-governance/prototype-before.jpg",
      },
    },
    group: "selected",
  },
  {
    slug: "policygap-insure",
    href: "/work/policygap-insure",
    title: "PolicyGap",
    description:
      "Reads a real insurance policy and explains it in plain language. Built independently to explore AI-native interface patterns.",
    outcome: "From concept to live AI-powered product",
    tags: ["AI", "Consumer B2C", "Built and shipped"],
    thumbnail: {
      src: "/images/policygap/b2_five_field_output.png",
      alt: "PolicyGap's five-field structured output with a plain-language adequacy read.",
    },
    cardImage: "/images/policygap/card.jpg",
    facts: [
      { label: "My role", value: "Solo: research, IA, UI, prompt design, and front-end build" },
      { label: "Stack", value: "Gemini API, built with Claude and Cursor, deployed on Vercel" },
      { label: "Status", value: "v1 live at policygap.insure" },
    ],
    outcomes: [
      "Live and gathering its first users and feedback",
      "Neutral by design: no recommendations, agents, or upsells",
      "Confidence signal on every extracted field",
    ],
    liveSite: { href: "https://policygap.insure", label: "Visit policygap.insure" },
    group: "independent",
  },
];

/** Topics offered as filters on the project grid, in display order. */
export const projectFilters = [
  "Enterprise B2B",
  "Developer platform",
  "Data visualization",
  "Governance",
  "AI",
] as const;

export function getCaseStudy(slug: string): CaseStudyData {
  const study = caseStudies.find((s) => s.slug === slug);
  if (!study) throw new Error(`Unknown case study: ${slug}`);
  return study;
}
