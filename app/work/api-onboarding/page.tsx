import type { Metadata } from "next";
import { caseStudyMetadata } from "@/lib/metadata";
import { CaseStudy, CaseStudySection } from "@/components/CaseStudy";
import { CaseStudyFigure } from "@/components/CaseStudyFigure";

export const metadata: Metadata = caseStudyMetadata(
  "api-onboarding",
  "Replaced a long partner API intake with a saved, staged workflow so Product Managers and engineers could reach integration readiness faster.",
);

export default function ApiOnboardingPage() {
  return (
    <CaseStudy
      slug="api-onboarding"
      title="API Partner Onboarding"
      subtitle={
        <p>
          Senior Product Designer · Enterprise B2B · Internal and third-party API
          partner platform
        </p>
      }
    >
      <CaseStudySection heading="Summary">
        <ul>
          <li>
            <strong>Role:</strong> Senior product designer, embedded with the
            partner API platform team
          </li>
          <li>
            <strong>Scope:</strong> 2 product-owner partners, about 15 API teams,
            about 4 stages from discovery through testing and iteration
          </li>
          <li>
            <strong>Estimated impact:</strong> Onboarding cycle time from about 90
            days to an estimated 3–4 weeks. Product Manager coordination effort
            down an estimated 65–75%.
          </li>
          <li>
            <strong>Validation:</strong> Prototype testing with 15–20 participants
          </li>
        </ul>
      </CaseStudySection>

      <CaseStudySection heading="Overview">
        <p>
          Partner onboarding was the main barrier to platform adoption. I replaced
          one long intake with a saved, staged workflow. Product Managers start
          each partnership, engineers complete the technical sections in the same
          record, and engineering received a reusable blueprint to extend the
          workflow.
        </p>
      </CaseStudySection>

      <CaseStudySection heading="How the estimates were derived">
        <p>
          Every impact figure in this case study is an estimate based on
          self-reported data, not instrumented measurement.
        </p>
        <ul>
          <li>
            <strong>Baseline (about 90 days):</strong> Product owners estimated
            how long their previous partnerships took to onboard.
          </li>
          <li>
            <strong>Projected cycle time (3–4 weeks):</strong> Product owners
            estimated the expected duration under the new flow. This is a
            projection from self-reports, not an observed result.
          </li>
          <li>
            <strong>Coordination reduction (65–75%):</strong> The same product
            owners estimated their coordination effort before and after the
            change, using a survey.
          </li>
          <li>
            <strong>Limitation:</strong> These figures depend on recall and
            expectation. Stage timestamps are not yet tracked. See &quot;What
            I&apos;d do differently.&quot;
          </li>
        </ul>
      </CaseStudySection>

      <CaseStudySection heading="Context">
        <p>
          The partner API platform&apos;s onboarding had grown across several
          teams. Requirements lived in wiki pages and intake documents with no
          structure and no saved state. Partners faced 46 numbered technical
          questions on day one, most of which weren&apos;t relevant until
          integration began. Product Managers collected, re-entered, and chased
          answers by hand. Product owners estimated that onboarding often took
          close to 90 days.
        </p>
        <CaseStudyFigure
          src="/images/api-onboarding/a1_legacy_complexity_map.svg"
          alt="Diagram showing wiki docs, email threads, spreadsheets, PM mediation, and engineering clarification feeding into manual coordination, which leads to a delayed onboarding cycle."
          caption="Wiki docs, email, and spreadsheets forced manual PM mediation before engineering could clarify requirements."
        />
      </CaseStudySection>

      <CaseStudySection heading="Approach">
        <p>
          Interviews mapped the workflow across Product, Engineering, and partner
          teams. They showed that Business Managers started most partnerships, not
          engineers, so the first questions had to serve them. I worked with
          Product and Engineering leadership to audit every technical question,
          then sorted each one by owner and implementation stage.
        </p>
        <CaseStudyFigure
          src="/images/api-onboarding/a2_question_audit_framework.svg"
          alt="Table of technical questions sorted by question type, priority, implementation stage, and owner. Rows include business context, authentication, data schema, compliance, and API endpoints."
          caption="Every technical question was sorted by type, priority, stage, and owner."
        />
      </CaseStudySection>

      <CaseStudySection heading="Key decisions">
        <h3 className="case-study__subheading">1. Split intake by owner</h3>
        <p>
          Business setup needed only a few details to create a business unit
          account, and the managers were the people who would set it up. The rest
          of the questions were technical. Splitting them let business leaders
          sign on first and let the engineer complete the technical information
          afterward. Tier 1 collects 10 business questions. I also designed a
          checklist of technical requirements on the page. Business partners could
          see what to pass along, and technical partners could see what
          they&apos;d need before signing in.
        </p>
        <CaseStudyFigure
          src="/images/api-onboarding/a4_new_onboarding_flow.svg"
          alt="Five-stage onboarding flow: initiate the partnership, create a profile with business context, technical configuration covering auth, schema, and API, integration setup, and validation as a go-live check, in a linear progression designed to remove clarification loops."
          caption="Onboarding stages aligned with the real implementation sequence."
        />
        <CaseStudyFigure
          src="/images/api-onboarding/a3_progressive_disclosure_model.svg"
          alt="Diagram of two tiers. Tier 1 is a fast-track intake of 10 business questions with low friction. Tier 2 is a phased technical intake covering authentication, data schema, API, and compliance, with high rigor. Tier 2 opens on readiness."
          caption="Tier 1 starts the partnership quickly; Tier 2 opens when the technical work is ready."
        />

        <h3 className="case-study__subheading">
          2. A saved record that hands off to engineering
        </h3>
        <p>
          A Product Manager signs up and completes Tier 1. The saved record then
          holds the partnership for its full life. The PM hands the technical
          steps to an engineer through a magic link, and the engineer completes
          steps 2 to 4 in the same record. The PM doesn&apos;t start from scratch
          on each request. They return to what&apos;s already saved and reference
          it. Each field is validated when its step is completed, and a checklist
          shows the engineer what&apos;s still missing.
        </p>
        <CaseStudyFigure
          src="/images/api-onboarding/a5_annotated_wireframes.svg"
          alt="Annotated wireframes in three panels. Business profile groups company info and contact fields by context. Technical intake offers auth protocol options (OAuth 2.0, SAML, API key) with inline context and a data region field, with labels intended to reduce clarification requests. Progressive reveal shows the business profile complete, auth config in progress, and data schema and validation locked until earlier stages are complete."
          caption="Wireframes grouped fields by context and unlocked later stages on completion."
        />

        <h3 className="case-study__subheading">
          3. A structured data model as a shared surface
        </h3>
        <p>
          I worked with one of the product managers to define a partnership model
          across teams. A profile is created at initiation, and business context,
          credentials, schema, and compliance attach to it as each stage
          completes. Information entered once travels with the partnership. That
          structure is what kept the process from sliding back into manual
          handoffs.
        </p>
        <CaseStudyFigure
          src="/images/api-onboarding/a6_system_persistence_model.svg"
          alt="Diagram: a partner profile created at initiation, with company, auth, region, and contacts, feeds a structured data store holding business context, auth credentials, and schema and compliance. The config, integration, and validation stages each draw on the store."
          caption="One partnership record carried business context, credentials, and schema across stages."
        />

        <h3 className="case-study__subheading">4. Testing changed the proposal</h3>
        <p>
          I tested high-fidelity prototypes with 15–20 participants, measuring
          comprehension, completion time, and back-and-forth. Testing changed the
          initial layout and the step counter display, which shaped the final
          version.
        </p>

        <h3 className="case-study__subheading">
          5. Accessibility beyond the component library
        </h3>
        <p>
          The workflow was built on an established enterprise design system
          whose components did not fully cover accessibility across a long,
          multi-step form. I advocated for a logical keyboard order through
          each step, set the semantic heading hierarchy by hand where the
          components didn&apos;t provide one, and introduced keyboard-based jump
          navigation so people could move through the form efficiently.
          Accessible components don&apos;t automatically add up to an accessible
          workflow, so I treated it as part of the interaction design.
        </p>
      </CaseStudySection>

      <CaseStudySection heading="Enabling engineering">
        <p>
          Engineering hadn&apos;t yet prioritized the order of its technical
          requirements. Rather than wait, I built the form and interaction
          behaviors as a blueprint: group layout, field types, inline help, error
          patterns, and stage rules. Engineering teams add their questions
          following the design system.
        </p>
      </CaseStudySection>

      <CaseStudySection heading="Stakeholder alignment">
        <p>
          A product manager questioned the tiered approach and escalated it to our
          VP with a competing proposal. When the VP reviewed both, the two
          solutions had converged on the same structure. With both sides looking
          at the same design, the conversation moved from which approach to use to
          how to build it. The product manager got on board.
        </p>
        <p>
          From there, the lead engineer determined the best sequence for the
          questions. Because engineering didn&apos;t yet know that sequence, I
          prototyped the first section completely using the initial onboarding
          questions. Engineering received the layout and components for the
          remaining sections, so they could build without waiting on me.
        </p>
      </CaseStudySection>

      <CaseStudySection heading="Results">
        <ul>
          <li>
            <strong>Cycle time:</strong> From about 90 days to an estimated 3–4
            weeks. Both figures come from product-owner self-reports.
          </li>
          <li>
            <strong>Product Manager coordination and re-entry:</strong> An
            estimated 65–75% reduction, from the same survey.
          </li>
          <li>
            <strong>Saved, shared records:</strong> Teams can sign in, complete
            their sections, and save their work. This removed the need to keep
            following up with other team members.
          </li>
          <li>
            <strong>Engineering:</strong> Engineers could start their sections
            from the shared layout and components without waiting on design.
          </li>
          <li>
            <strong>Platform:</strong> The blueprint lets teams add requirements
            without returning to fragmented intake.
          </li>
        </ul>
        <CaseStudyFigure
          src="/images/api-onboarding/a7_impact_summary.svg"
          alt="Two horizontal bars on a shared days axis. The top bar, in gray, shows about 90 days before. The bottom bar, in blue, shows a 21–28 day range after. Both are labeled as estimates from product-owner self-reports."
          caption="Estimated cycle time moved from about 90 days to a 21–28 day range, based on product-owner self-reports."
        />
      </CaseStudySection>

      <CaseStudySection heading="What I'd do differently">
        <p>
          Engineering didn&apos;t support embedding tracking metrics in the
          sign-up form at the time, so the cycle-time and coordination figures
          still rely on self-reporting. I should have taken that requirement to
          their director. I&apos;d now bring measurement to engineering leadership
          early, frame stage timestamps as a launch requirement, and agree on the
          measurement plan before the first prototype test. Built-in tracking
          would replace these estimates with observed data.
        </p>
      </CaseStudySection>
    </CaseStudy>
  );
}
