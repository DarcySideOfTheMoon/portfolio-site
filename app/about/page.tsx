import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import Link from "next/link";
import { CONTACT_EMAIL, LINKEDIN_URL, RESUME_URL } from "@/lib/nav";

export const metadata: Metadata = pageMetadata(
  "About",
  "Senior Product Designer specializing in complex enterprise products, developer experiences, fintech, and accessible design systems. Open to remote and contract opportunities.",
  "/about",
);

const expertise = [
  "API platforms and developer ecosystems",
  "Enterprise B2B products",
  "Data visualization and analytics",
  "Role-based access control and governance",
  "Accessibility and design systems",
  "AI-assisted product development",
] as const;

const aiWorkflow = [
  {
    title: "Discovery and problem framing",
    body: "Define user needs, constraints, assumptions, and opportunities.",
  },
  {
    title: "Product strategy",
    body: "Turn insights into requirements, priorities, and measurable success criteria.",
  },
  {
    title: "Design and prototyping",
    body: "Explore interaction patterns, workflows, and accessible interface solutions.",
  },
  {
    title: "AI-assisted implementation",
    body: "Work with Claude Code and Cursor to turn design decisions into functional software.",
  },
  {
    title: "Validation and refinement",
    body: "Review generated code, evaluate usability and accessibility, test functionality, and fix regressions.",
  },
  {
    title: "Deployment and iteration",
    body: "Ship working products and let feedback guide what comes next.",
  },
] as const;

const toolkit = [
  { group: "Product design", tools: ["Figma", "Interaction design", "Design systems"] },
  { group: "AI-assisted discovery and design", tools: ["ChatGPT", "Claude", "Structured prompting"] },
  {
    group: "Prototyping",
    tools: ["Figma", "AI-assisted prototyping", "Code-based interactive prototypes"],
  },
  { group: "AI-assisted development", tools: ["Claude Code", "Cursor"] },
  { group: "Development and deployment", tools: ["Next.js", "Vercel", "GitHub"] },
  {
    group: "Accessibility",
    tools: ["Semantic structure", "Keyboard navigation", "Accessible interaction design"],
  },
] as const;

function ContactActions() {
  return (
    <div className="about-intro__actions">
      <Link href="/work" className="btn btn--primary">
        Selected work <span aria-hidden>→</span>
      </Link>
      <a
        href={RESUME_URL}
        className="btn btn--outline"
        target="_blank"
        rel="noopener noreferrer"
      >
        View résumé <span aria-hidden>↗</span>
        <span className="sr-only"> (PDF, opens in a new tab)</span>
      </a>
      <a href={`mailto:${CONTACT_EMAIL}`} className="btn btn--outline">
        Email
      </a>
      <a
        href={LINKEDIN_URL}
        className="btn btn--outline"
        target="_blank"
        rel="noopener noreferrer"
      >
        LinkedIn <span aria-hidden>↗</span>
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    </div>
  );
}

export default function AboutPage() {
  return (
    <div className="about-page">
      <header id="intro" className="about-intro">
        <p className="eyebrow">About me</p>
        <h1 className="about-intro__title">I make complex things feel simple.</h1>
        <p className="about-intro__role">
          Senior Product Designer
          <span aria-hidden> | </span>
          <span className="sr-only">: </span>
          Enterprise UX · Developer Experience · Design Systems
        </p>
        <div className="about-prose about-prose--lead">
          <p>
            I&apos;m a Senior Product Designer specializing in complex enterprise
            products, developer experiences, fintech, and accessible design
            systems. My experience at American Express and AWS combines
            research-informed design, systems thinking, and an engineering-aware
            approach to product development.
          </p>
          <p>
            I specialize in transforming complex, engineering-dependent workflows
            into intuitive, scalable, self-service product experiences.
          </p>
        </div>
        <ul className="tag-list about-expertise" aria-label="Areas of experience">
          {expertise.map((e) => (
            <li key={e} className="tag">
              {e}
            </li>
          ))}
        </ul>
        <p className="about-availability">
          <span className="about-availability__dot" aria-hidden />
          Open to remote Senior Product Designer roles and contract work.
        </p>
        <ContactActions />
      </header>

      <section id="my-path" className="about-section" aria-labelledby="my-path-heading">
        <h2 id="my-path-heading" className="about-section__title">
          An unconventional path to product design
        </h2>
        <div className="about-prose">
          <p>
            I started in the visual arts. In the early 2000s, before I&apos;d
            taken a formal art class, I was selected for a city-funded arts
            project that premiered at the Bellevue Art Museum. I later helped lead
            an international arts cooperative in Taipei and worked in the
            education department of a government-run art museum in Shanghai.
          </p>
          <p>
            My path into technology began in web development. The turning point
            came while observing a usability study at F5 Networks, watching
            someone struggle through an experience I&apos;d helped build.
          </p>
          <p className="about-callout">
            I wanted to know why. What did they expect, and where did their
            mental model part ways with the system?
          </p>
          <p>
            That question moved me into product design. Since then I&apos;ve
            designed complex technical and enterprise products, from API partner
            onboarding and performance analytics to access governance, bringing an
            artist&apos;s eye, a researcher&apos;s curiosity, and a
            developer&apos;s sense of how things get built.
          </p>
        </div>
      </section>

      <section id="ai" className="about-section" aria-labelledby="ai-heading">
        <h2 id="ai-heading" className="about-section__title">
          Designing and building with AI
        </h2>
        <div className="about-prose">
          <p>
            I use AI as a collaborative tool throughout the product development
            lifecycle, combining research-informed design, technical
            experimentation, and human-led decision-making. My approach connects
            product strategy and interface design with rapid prototyping,
            implementation, and iterative evaluation.
          </p>
        </div>
        <ol className="about-cards about-steps">
          {aiWorkflow.map((step, i) => (
            <li key={step.title} className="about-card about-card--compact">
              <p className="about-card__number" aria-hidden>
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="about-card__title">{step.title}</h3>
              <p className="about-card__body">{step.body}</p>
            </li>
          ))}
        </ol>
        <div className="about-prose about-ai-note">
          <p>
            I use tools such as ChatGPT, Claude, Claude Code, and Cursor across
            discovery, ideation, design exploration, prototyping,
            implementation, and iterative refinement. AI accelerates my workflow,
            while design judgment, research, accessibility, and human-centered
            decision-making remain central to my practice.
          </p>
          <p>
            <Link href="/work/policygap-insure">PolicyGap</Link> is one example: I
            designed, built, and shipped it independently this way, and v1 is live
            at policygap.insure.
          </p>
        </div>
      </section>

      <section id="toolkit" className="about-section" aria-labelledby="toolkit-heading">
        <h2 id="toolkit-heading" className="about-section__title">
          Toolkit
        </h2>
        <div className="about-prose">
          <p>
            I choose the prototyping method based on the problem, technical
            constraints, and learning objectives. My toolkit spans traditional
            design tools, structured AI prompting, and functional code-based
            prototypes, so I can move from early exploration to realistic,
            interactive product experiences.
          </p>
        </div>
        <dl className="about-toolkit">
          {toolkit.map((t) => (
            <div key={t.group} className="about-toolkit__group">
              <dt>{t.group}</dt>
              <dd>
                <ul className="tag-list">
                  {t.tools.map((tool) => (
                    <li key={tool} className="tag">
                      {tool}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
        <p className="about-toolkit__note">
          I move between conventional design deliverables and working software
          prototypes as the problem requires. I&apos;m a designer who builds,
          not a software engineer.
        </p>
      </section>

      <section id="beyond" className="about-section" aria-labelledby="beyond-heading">
        <h2 id="beyond-heading" className="about-section__title">
          Beyond the screen
        </h2>
        <div className="about-prose">
          <p>
            I&apos;m an artist at heart: painting, filmmaking, and storytelling.
            I&apos;m drawn to work that rewards close observation, whether
            it&apos;s a Dutch botanical painting, an unusually thoughtful
            interface, or a David Lynch film on its fourth viewing. Away from
            screens, I&apos;m usually on the trails around Olympia, Washington.
          </p>
        </div>
      </section>

      <section id="contact" className="about-contact" aria-labelledby="contact-heading">
        <h2 id="contact-heading" className="about-contact__title">
          Let&apos;s work together
        </h2>
        <div className="about-prose">
          <p>
            I&apos;m available for remote Senior Product Designer roles and
            contract work, especially in developer platforms, fintech, B2B SaaS,
            and research tooling.
          </p>
        </div>
        <ContactActions />
        <p className="about-contact__note">
          Based in the Olympia, Washington area · Open to remote opportunities
        </p>
      </section>
    </div>
  );
}
