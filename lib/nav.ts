import { caseStudies } from "@/lib/case-studies";

/** Header Work menu — labels match case study cards. */
export const workNavItems = caseStudies.map(({ href, title }) => ({
  href,
  label: title,
}));

/** Header About menu — anchor links to /about sections. */
export const aboutNavItems = [
  { href: "/about#my-path", label: "My Path to Design" },
  { href: "/about#approach", label: "How I Approach Design" },
  { href: "/about#value", label: "Where I Bring Value" },
  { href: "/about#contact", label: "Let's Work Together" },
] as const;

export const CONTACT_EMAIL = "ms.darcy.mccabe@gmail.com";
