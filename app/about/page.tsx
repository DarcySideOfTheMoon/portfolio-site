import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_EMAIL } from "@/lib/nav";

export const metadata: Metadata = {
  title: "About",
  description:
    "Senior Product Designer working across enterprise UX, developer experience, and design systems. I make complex things feel simple.",
};

const perspectives = [
  {
    number: "01",
    title: "The Artist's Eye",
    lede: "Craft is part of usability.",
    body: [
      "My background in the arts informs how I think about composition, hierarchy, rhythm, and visual communication.",
      "I care about the details because they influence how people understand and experience a product. Thoughtful typography, spacing, interaction patterns, and visual hierarchy reduce cognitive effort and make complex interfaces feel more intuitive.",
      "Beautiful design isn't the opposite of functional design. At its best, beauty makes functionality clearer.",
    ],
  },
  {
    number: "02",
    title: "The Researcher's Curiosity",
    lede: "Understand the problem before committing to a solution.",
    body: [
      "Research helps me move beyond assumptions and understand what people are actually trying to accomplish.",
      "I approach problems with curiosity, empathy, and a willingness to challenge my own ideas. I look for patterns in behavior, identify friction, and distinguish between what users request and what they genuinely need.",
      "I use those insights to inform priorities, evaluate tradeoffs, and help teams make better product decisions.",
    ],
  },
  {
    number: "03",
    title: "The Builder's Mindset",
    lede: "Design for the product that needs to exist, not just the prototype.",
    body: [
      "Starting my career in development shaped how I approach design.",
      "I think about technical feasibility, system constraints, scalability, and implementation early. I collaborate closely with engineers to explore alternatives, understand dependencies, and find solutions that balance user needs with technical and business realities.",
      "I value reusable patterns, clear design specifications, thoughtful accessibility, and the kind of collaboration that makes the transition from design to development easier.",
      "The goal isn't simply to hand off a design. It's to help the team deliver a better product.",
    ],
  },
] as const;

const valueAreas = [
  {
    title: "Enterprise Platforms and Developer Experience",
    body: "Simplifying sophisticated workflows involving APIs, partner onboarding, permissions, governance, and technical integrations.",
  },
  {
    title: "Analytics and Data-Rich Interfaces",
    body: "Making complex information understandable through purposeful visualization, clear information architecture, and actionable insights.",
  },
  {
    title: "Design Systems and Accessibility",
    body: "Creating scalable, consistent interfaces that balance visual quality, usability, inclusive design, and engineering efficiency.",
  },
  {
    title: "Research-Informed Product Decisions",
    body: "Connecting customer insights with product strategy, technical constraints, and organizational priorities.",
  },
  {
    title: "Cross-Functional Product Collaboration",
    body: "Working with product managers, engineers, researchers, and stakeholders to navigate ambiguity, establish shared understanding, and move complex initiatives forward.",
  },
] as const;

export default function AboutPage() {
  return (
    <div className="about-page">
      <header id="intro" className="about-intro">
        <p className="eyebrow">About Me</p>
        <h1 className="about-intro__title">I make complex things feel simple.</h1>
        <p className="about-intro__role">
          Senior Product Designer
          <span aria-hidden> | </span>
          <span className="sr-only">: </span>
          Enterprise UX · Developer Experience · Design Systems
        </p>
        <div className="about-prose about-prose--lead">
          <p>
            I&apos;m a Senior Product Designer with more than a decade of experience
            working at the intersection of human behavior, complex technology, and
            thoughtful visual design.
          </p>
          <p>
            My experience includes designing enterprise products and
            developer-facing experiences at American Express and AWS, with a focus
            on making sophisticated systems easier to understand, navigate, and use.
          </p>
          <p>
            From API partner onboarding and performance analytics to role-based
            access governance, I&apos;m drawn to problems where the underlying
            complexity is unavoidable, but the user experience doesn&apos;t have to
            be.
          </p>
          <p>
            I bring an unusual combination of perspectives to my work: an
            artist&apos;s eye for detail, a researcher&apos;s curiosity about human
            behavior, and an engineering-informed understanding of how products are
            built.
          </p>
          <p>
            I believe great product design requires more than a polished interface.
            It requires asking the right questions, navigating constraints, making
            thoughtful tradeoffs, and working with teams to turn ambiguity into
            something useful.
          </p>
        </div>
        <div className="about-intro__actions">
          <Link href="/work" className="btn btn--primary">
            Explore my work <span aria-hidden>→</span>
          </Link>
          <a href={`mailto:${CONTACT_EMAIL}`} className="btn btn--outline">
            Get in touch <span aria-hidden>↗</span>
          </a>
        </div>
      </header>

      <section id="my-path" className="about-section" aria-labelledby="my-path-heading">
        <h2 id="my-path-heading" className="about-section__title">
          An Unconventional Path to Product Design
        </h2>
        <div className="about-prose">
          <p>I&apos;ve always had an eye for design, long before I had a title for it.</p>
          <p>
            In the early 2000s, I was selected for a city-funded arts project that
            premiered at the Bellevue Art Museum and received recognition from the
            Mayor of Kent. I hadn&apos;t taken a formal art class yet.
          </p>
          <p>
            I later helped lead an international arts cooperative in Taipei and
            worked in the education department of a government-run art museum in
            Shanghai.
          </p>
          <p>
            My early career took me across disciplines, countries, and industries
            before I eventually found my way into technology.
          </p>
          <p>I started as a web developer.</p>
          <p>
            The turning point came while observing a usability study at F5
            Networks. I watched someone struggle to complete a task in an experience
            I&apos;d helped build.
          </p>
          <p>
            What fascinated me wasn&apos;t simply that the interface wasn&apos;t
            working as intended. I wanted to understand why.
          </p>
          <p className="about-callout">
            What did the person expect? Where did their mental model diverge from
            the system? What assumptions had we made, and how could we design
            something better?
          </p>
          <p>That experience changed the direction of my career.</p>
          <p>
            I recognized that product design brought together the things I&apos;d
            always cared about: visual craft, human understanding, problem-solving,
            and the practical challenge of making complicated ideas work.
          </p>
          <p>I&apos;ve been working at that intersection ever since.</p>
        </div>
      </section>

      <section id="approach" className="about-section" aria-labelledby="approach-heading">
        <p className="eyebrow">How I Approach Design</p>
        <h2 id="approach-heading" className="about-section__title">
          Three Perspectives. One Practice.
        </h2>
        <ol className="about-cards about-cards--three">
          {perspectives.map((p) => (
            <li key={p.number} className="about-card">
              <p className="about-card__number" aria-hidden>
                {p.number}
              </p>
              <h3 className="about-card__title">
                <span className="sr-only">{p.number}: </span>
                {p.title}
              </h3>
              <p className="about-card__lede">{p.lede}</p>
              {p.body.map((para) => (
                <p key={para} className="about-card__body">
                  {para}
                </p>
              ))}
            </li>
          ))}
        </ol>
      </section>

      <section id="value" className="about-section" aria-labelledby="value-heading">
        <p className="eyebrow">Where I Bring the Most Value</p>
        <h2 id="value-heading" className="about-section__title">
          Complex Products. Clear Experiences.
        </h2>
        <ul className="about-cards about-cards--value">
          {valueAreas.map((v) => (
            <li key={v.title} className="about-card about-card--compact">
              <h3 className="about-card__title">{v.title}</h3>
              <p className="about-card__body">{v.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="beyond" className="about-section" aria-labelledby="beyond-heading">
        <h2 id="beyond-heading" className="about-section__title">
          Beyond the Screen
        </h2>
        <div className="about-prose">
          <p>I&apos;ve always been an artist at heart.</p>
          <p>
            Outside product design, my interests span painting, filmmaking,
            storytelling, and the intersection of traditional craftsmanship and
            emerging technology.
          </p>
          <p>
            I&apos;m drawn to work that rewards curiosity and close observation,
            whether that&apos;s a Dutch botanical painting, an unusually thoughtful
            interface, or a David Lynch film that reveals something new on the
            fourth viewing.
          </p>
          <p>
            I&apos;m also happiest exploring the forests and trails around Olympia,
            Washington, where stepping away from screens often gives me an entirely
            different perspective on whatever I&apos;ve been thinking about.
          </p>
          <p>
            I believe creative curiosity makes me a better designer. It keeps me
            observant, experimental, and willing to approach familiar problems from
            unfamiliar directions.
          </p>
        </div>
      </section>

      <section id="contact" className="about-contact" aria-labelledby="contact-heading">
        <h2 id="contact-heading" className="about-contact__title">
          Let&apos;s Work Together
        </h2>
        <div className="about-prose">
          <p>
            I&apos;m interested in remote Senior Product Designer opportunities with
            teams that value thoughtful craft, strong collaboration, accessibility,
            and complex problem-solving.
          </p>
          <p>
            I&apos;m particularly excited by developer platforms, fintech, B2B SaaS,
            research tooling, and products that turn sophisticated technology into
            genuinely useful experiences.
          </p>
          <p>
            If you&apos;re building something complex and believe the experience
            should feel anything but complicated, I&apos;d love to connect.
          </p>
        </div>
        <p className="about-contact__email">
          <a href={`mailto:${CONTACT_EMAIL}`} className="btn btn--primary">
            Get in touch <span aria-hidden>↗</span>
          </a>
        </p>
        <p className="about-contact__note">Based in Olympia, Washington · Pacific Northwest</p>
      </section>
    </div>
  );
}
