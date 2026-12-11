import Link from "next/link";
import { CONTACT_EMAIL } from "@/lib/nav";
import { HeaderNav } from "./HeaderNav";
import { LogoMark } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link href="/" className="site-logo">
          <LogoMark />
          <span>Darcy McCabe</span>
        </Link>
        <HeaderNav />
        <div className="site-header__actions">
          <ThemeToggle />
          <a className="btn btn--outline btn--sm" href={`mailto:${CONTACT_EMAIL}`}>
            Get in touch <span aria-hidden>↗</span>
          </a>
        </div>
      </div>
    </header>
  );
}
