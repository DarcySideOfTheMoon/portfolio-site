import { caseStudies } from "@/lib/case-studies";

/** Header Work menu — labels match case study cards. */
export const workNavItems = caseStudies.map(({ href, title }) => ({
  href,
  label: title,
}));

/** Header About menu — anchor links to /about sections. */
export const aboutNavItems = [
  { href: "/about#my-path", label: "My Path to Design" },
  { href: "/about#ai", label: "Designing and Building with AI" },
  { href: "/about#toolkit", label: "Toolkit" },
  { href: "/about#contact", label: "Let's Work Together" },
] as const;

export const CONTACT_EMAIL = "ms.darcy.mccabe@gmail.com";

/** Résumé PDF in public/. */
export const RESUME_URL = "/Darcy-McCabe-Resume.pdf";

export const LINKEDIN_URL = "https://www.linkedin.com/in/darcy-mccabe/";
