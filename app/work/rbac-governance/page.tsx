import type { Metadata } from "next";
import { caseStudyMetadata } from "@/lib/metadata";
import { CaseStudy, CaseStudySection } from "@/components/CaseStudy";
import { CaseStudyFigure } from "@/components/CaseStudyFigure";

export const metadata: Metadata = caseStudyMetadata(
  "rbac-governance",
  "Turned engineering-mediated access requests into customer-managed governance, with three clear roles and a two-Principal ownership safeguard.",
);

const comparison = [
  ["Personnel management", "Email requests to engineering", "Customer-managed access"],
  ["Access provisioning", "Dependent on engineering availability", "On-demand actions by authorized Principals"],
  ["Role comprehension", "Fragmented, cascading tabbed views", "Scannable role and permission comparisons"],
  ["Customer autonomy", "Limited administrative independence", "Self-service team management"],
  ["Ownership continuity", "Potential dependency on individual administrators", "Two-Principal redundancy safeguards"],
  ["Engineering involvement", "Required for routine personnel requests", "No longer required for supported self-service actions"],
  ["Governance approach", "Predominantly reactive", "Preventative, product-supported governance"],
] as const;

const timeline = [
  {
    when: "Pre-launch",
    focus: "Baseline",
    detail: "Provisioning times, engineering requests, access recovery incidents, and customer satisfaction",
  },
  {
    when: "3 months",
    focus: "Adoption",
    detail: "Self-service usage, role comprehension, and initial administrative friction",
  },
  {
    when: "6 months",
    focus: "Effectiveness",
    detail: "Engineering dependency, ownership changes, and governance safeguard usage",
  },
  {
    when: "9 months",
    focus: "Optimization",
    detail: "Emerging use cases, unmet permission needs, and refinement opportunities",
  },
  {
    when: "Annually",
    focus: "Governance maturity",
    detail: "Customer satisfaction, ownership continuity, and evolving organizational requirements",
  },
] as const;

export default function RbacGovernancePage() {
  return (
    <CaseStudy
      slug="rbac-governance"
      title="Enterprise Governance & Role-Based Access Control (RBAC)"
      summary="From engineering-mediated access requests to on-demand, customer-managed governance."
      subtitle={
        <>
          <p>Banking API for Developer Ecosystem</p>
          <p>Enterprise B2B</p>
        </>
      }
      belowIntro={
        <CaseStudyFigure
          src="/images/rbac-governance/c1_permission_architecture.svg"
          alt="Governance architecture: an organization's roles branch into Principal with full control, Steward with configuration and keys, and Observer with read-only access, each assigned to users."
          caption="Three fixed roles, Principal, Steward, and Observer, aligned to least-privilege principles"
        />
      }
    >
      <CaseStudySection heading="Summary">
        <ul>
          <li>
            <strong>Role:</strong> Product designer embedded with platform
            engineering, security stakeholders, and product leadership
          </li>
          <li>
            <strong>Solution:</strong> Customer-managed access administration
            with three defined roles: Principal, Steward, and Observer
          </li>
          <li>
            <strong>Governance:</strong> A two-Principal redundancy model,
            designed to keep administrative ownership continuous
          </li>
          <li>
            <strong>Outcome:</strong> Routine personnel management moved from
            email requests to engineering to customer self-service. This is a
            change in product capability and workflow, not an instrumented
            measurement of provisioning time or savings.
          </li>
          <li>
            <strong>Validation:</strong> Task-based usability studies
          </li>
        </ul>
      </CaseStudySection>

      <CaseStudySection heading="Problem">
        <p>
          As the Open Banking developer ecosystem expanded, access management
          stayed with internal engineering teams instead of living in the
          customer-facing product. Customers who needed to add people or change
          permissions emailed engineering, and engineering configured access on
          their behalf: an unnecessary operational dependency for routine
          administration.
        </p>
        <p>
          The internal access management console was hard to find and relied on
          cascading tabbed views. It presented large amounts of permissions
          information without a clear, comprehensible hierarchy. The legacy
          console spread access across six overlapping roles: Owner, Admin,
          Developer, Auditor, Vendor Integrator, and Read-Only Vendor.
        </p>
        <p>The experience created several challenges:</p>
        <ul>
          <li>Routine access management required engineering intervention.</li>
          <li>Customers had limited autonomy over their own teams.</li>
          <li>Role capabilities and restrictions were difficult to compare.</li>
          <li>Governance information lacked visual hierarchy.</li>
          <li>Ownership changes introduced potential continuity risks.</li>
          <li>
            Engineering handled administrative requests that customers could
            have handled themselves.
          </li>
        </ul>
        <p>
          The underlying challenge was not only interface complexity. The
          access architecture placed routine operational work on engineering
          instead of empowering customers within appropriate governance
          boundaries.
        </p>
        <CaseStudyFigure
          src="/images/rbac-governance/c7_personnel_workflow.svg"
          alt="Personnel management workflow. Before, engineering-mediated: the customer emails engineering, then engineering configures access, so the customer waits on engineering; roles were hard to compare across cascading tabs. After, customer-managed: a Principal opens Access, compares role permissions, and adds or updates access on demand in the product, within role boundaries and the two-Principal safeguard. Labeled as a change in capability, not an instrumented measurement."
          caption="Personnel management moved from email requests to engineering to on-demand, customer-managed access"
        />
      </CaseStudySection>

      <CaseStudySection heading="Objective">
        <p>
          My objective was to turn an engineering-mediated access process into
          a scalable, customer-managed governance experience. It had to balance
          customer autonomy with security, permission clarity, administrative
          continuity, and less operational dependency.
        </p>
        <p>
          Working with platform engineering, security stakeholders, and product
          leadership, I designed a role-based access control experience that
          made governance principles understandable and actionable inside the
          product. Customers needed to manage their own teams without
          compromising platform security or introducing new administrative
          risk.
        </p>
      </CaseStudySection>

      <CaseStudySection heading="Approach">
        <p>
          I began by auditing existing permission workflows and reviewing
          support escalation patterns related to access management. The core
          problem was structural rather than visual: governance logic had not
          been encoded in the product experience. I reframed the work from
          interface design to security architecture expressed through
          interaction design.
        </p>
        <p>
          Working closely with engineering and security partners, I defined
          three fixed roles with clearly scoped authority, and tested the
          interaction patterns through task-based usability studies so people
          could assign, modify, and audit permissions without outside help.
          Design documentation covered role definitions, escalation logic, and
          edge cases.
        </p>
        <CaseStudyFigure
          src="/images/rbac-governance/c5_decision_tradeoffs.svg"
          alt="Two trade-offs. Simplicity versus flexibility: three fixed roles with no custom role builder, so a change to a role updates everyone who holds it. Security versus autonomy: a minimum of two Principals enforced by the system, with billing and member removal kept with Principals."
          caption="Governance trade-offs balanced simplicity, autonomy, and security continuity"
        />
      </CaseStudySection>

      <CaseStudySection heading="Key decisions">
        <h3 className="case-study__subheading">1. Customer-managed access</h3>
        <p>
          After API partner onboarding and initial personnel onboarding,
          authorized customer representatives could manage personnel access
          within the platform. Principals could add authorized team members
          directly, so routine personnel changes no longer needed an email to
          engineering. Access management shifted from an internally mediated
          service to a customer-managed product capability.
        </p>

        <h3 className="case-study__subheading">
          2. Making complex permissions understandable
        </h3>
        <p>
          I replaced fragmented, cascading tabs with a structured role
          comparison. Each role&apos;s capabilities and restrictions became
          easy to scan and compare through:
        </p>
        <ul>
          <li>Clearly differentiated role definitions</li>
          <li>
            Explicit indicators of permitted and restricted actions, written as
            Full, Limited, Read, or None and as Allowed or Unavailable, not shown
            by color alone
          </li>
          <li>A module-by-module permission comparison matrix</li>
          <li>Consistent terminology and a clear information hierarchy</li>
          <li>Contextual guidance for informed role assignment</li>
        </ul>
        <p>
          Customers no longer had to interpret extensive permissions
          documentation. The interface communicated governance boundaries at
          the point of decision.
        </p>
        <CaseStudyFigure
          src="/images/rbac-governance/c2_role_matrix.svg"
          alt="Role matrix. Principal: full access to every module in both environments, including Team and Access and Billing; accountable for the environment, at least two required per project. Steward: Full or Limited on API modules, Read on logs, Limited on Team and Access, no Billing; operational control without financial exposure, with tighter limits in Production. Observer: Read on most modules, no access to Credentials and Keys, Billing, or Production Payments; the least-privilege default, sees what the team is granted and cannot change it."
          caption="Principal, Steward, and Observer, compared by access and rationale"
        />
        <CaseStudyFigure
          src="/images/rbac-governance/c4_component_patterns.svg"
          alt="Component patterns. A role selector with Steward selected and Observer unselected, each with a plain-language description. A permission comparison viewing as Observer in Production: View connections and View audit log are labeled Allowed; Send test payment and Rotate key are labeled Unavailable."
          caption="Role selection and permission comparison label allowed and restricted actions in text"
        />

        <h3 className="case-study__subheading">
          3. Preventative governance through ownership redundancy
        </h3>
        <p>
          To address continuity risk, I introduced a two-Principal redundancy
          model so customer teams keep administrative ownership when people or
          responsibilities change. It works at two levels:
        </p>
        <ul>
          <li>
            <strong>Enforced:</strong> Removing, downgrading, or deactivating a
            Principal is blocked when fewer than two Principals would remain.
            The system prompts the team to assign another Principal first.
          </li>
          <li>
            <strong>Guidance:</strong> When a project is at the minimum of two
            Principals, a persistent prompt asks the team to assign a backup
            Principal before changing either one.
          </li>
        </ul>
        <p>
          The model is designed to prevent orphaned projects and to reduce the
          chance that a team needs engineering to restore administrative access.
          Instead of relying on customers to remember governance best practice,
          the safeguards live in the access experience itself, turning
          governance from a reactive operational task into a product-supported
          capability.
        </p>
        <CaseStudyFigure
          src="/images/rbac-governance/c3_edge_case_logic_flow.svg"
          alt="Continuity logic. When a Principal is removed, downgraded, or deactivated, the system checks whether two or more Principals would remain. If yes, the change proceeds. If no, the change is blocked and the team is prompted to assign another Principal first, so a project keeps two Principals."
          caption="The two-Principal safeguard, designed to prevent orphaned projects"
        />

        <h3 className="case-study__subheading">
          4. Balancing autonomy and least privilege
        </h3>
        <p>
          Customers gained administrative independence within clearly defined
          role boundaries. Role-based interfaces serve two audiences: people
          doing their work, and administrators evaluating access.
        </p>
        <p>
          In the role experience, actions a role cannot use are hidden to
          reduce cognitive load. In the permission comparison mode,
          restricted actions stay visible and labeled, so administrators can
          see not only what a role can do, but also what it cannot do and why,
          before assigning it.
        </p>

        <h3 className="case-study__subheading">
          5. Accessible governance information
        </h3>
        <p>
          Permission tables and role comparisons are dense, and the enterprise
          design system&apos;s components did not fully cover their
          accessibility. I advocated for a logical keyboard flow through role
          assignment and the comparison views, established heading hierarchy
          where the components didn&apos;t provide one, and introduced
          keyboard-based jump navigation across the access views. With access
          levels written out in text, governance information doesn&apos;t
          depend on a mouse or on color.
        </p>
      </CaseStudySection>

      <CaseStudySection heading="Impact">
        <p>
          The table compares the access workflow before and after the
          redesign. It describes established changes in product capability,
          not measured provisioning times or operational savings.
        </p>
        <div
          className="cs-table-wrap"
          role="region"
          aria-label="Before and after comparison"
          tabIndex={0}
        >
          <table className="cs-table">
            <caption className="sr-only">
              Access management before and after the redesign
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
          Customer-managed personnel access for authorized Principals; three
          fixed roles with a scannable permission comparison; and two-Principal
          safeguards with blocking and guidance states.
        </p>
        <h3 className="case-study__subheading">Intended benefits</h3>
        <p>
          Faster access changes, fewer routine requests to engineering, greater
          customer confidence in role assignment, and fewer orphaned projects.
          These follow from the new capabilities but would require
          longitudinal measurement to confirm.
        </p>
        <CaseStudyFigure
          src="/images/rbac-governance/c6_impact_summary.svg"
          alt="Three strategic shifts, before to after: engineering-mediated administration, with personnel changes requested by email, to customer self-service, where Principals manage their own team's access; fragmented permission information in cascading tabs to transparent role comparison of Principal, Steward, and Observer side by side; and reactive ownership recovery that depended on individual administrators to preventative safeguards with two-Principal redundancy built into the product. Labeled as changes in capability, not instrumented measurements."
          caption="Three strategic shifts in capability; long-term effects not yet measured"
        />
      </CaseStudySection>

      <CaseStudySection heading="Measurement and limitations">
        <p>
          The redesign introduced customer-managed access and preventative
          governance safeguards, but comprehensive post-launch instrumentation
          was not established. The team did not formally quantify:
        </p>
        <ul>
          <li>Changes in access provisioning times</li>
          <li>Reductions in engineering-mediated personnel requests</li>
          <li>Customer adoption of self-service access management</li>
          <li>Improvements in customer satisfaction</li>
          <li>Frequency of administrative ownership changes</li>
          <li>Long-term effectiveness of the two-Principal redundancy model</li>
        </ul>
        <p>
          The capabilities above were delivered. The benefits they are designed
          to produce remain intended outcomes until they are measured over
          time.
        </p>
      </CaseStudySection>

      <CaseStudySection heading="What I'd do differently">
        <p>
          If I led this initiative again, I would establish a formal
          measurement framework during discovery and make analytics
          instrumentation a launch requirement. The redesign introduced
          customer autonomy and preventative safeguards; longitudinal product
          analytics would have shown how well they worked over time.
        </p>
        <p>
          I would partner with Product, Engineering, and Security to set
          pre-launch baselines and measure four areas:
        </p>
        <h3 className="case-study__subheading">Operational efficiency</h3>
        <ul>
          <li>Time from initial access request to successful provisioning</li>
          <li>Volume of engineering-mediated access requests</li>
          <li>Engineering time spent on routine access administration</li>
          <li>Frequency of support escalations involving access management</li>
        </ul>
        <h3 className="case-study__subheading">Customer autonomy and usability</h3>
        <ul>
          <li>Adoption of customer-managed personnel workflows</li>
          <li>Completion rates for role assignment and modification</li>
          <li>Time to complete common administrative tasks</li>
          <li>Permission-related errors and abandoned workflows</li>
          <li>Customer confidence in choosing appropriate roles</li>
        </ul>
        <h3 className="case-study__subheading">Governance effectiveness</h3>
        <ul>
          <li>Frequency of Principal ownership changes</li>
          <li>Frequency of projects approaching insufficient Principal redundancy</li>
          <li>Use of preventative governance prompts and safeguards</li>
          <li>Ownership continuity during personnel transitions</li>
          <li>Administrative access recovery incidents</li>
          <li>
            Cases where the redundancy model preserved administrative
            continuity, where identifiable
          </li>
        </ul>
        <h3 className="case-study__subheading">Proposed longitudinal research</h3>
        <p>
          I would pair the instrumentation with a structured research program,
          combining behavioral analytics, surveys, and targeted interviews.
        </p>
        <ol className="cs-timeline" aria-label="Proposed post-launch evaluation">
          {timeline.map((step) => (
            <li key={step.when}>
              <span className="cs-timeline__when">{step.when}</span>
              <strong className="cs-timeline__focus">{step.focus}</strong>
              <span className="cs-timeline__detail">{step.detail}</span>
            </li>
          ))}
        </ol>
        <p>
          The goal: a continuous improvement cycle that validates not only
          usability and adoption, but the long-term operational and governance
          effectiveness of the solution.
        </p>
      </CaseStudySection>
    </CaseStudy>
  );
}
