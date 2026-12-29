import { CONTACT_EMAIL, LINKEDIN_URL } from "@/lib/nav";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <p className="site-footer__text">
          Designed in Olympia, WA <span aria-hidden>✨</span>
        </p>
        <p className="site-footer__links">
          <a href={`mailto:${CONTACT_EMAIL}`}>Email</a>
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
            LinkedIn <span aria-hidden>↗</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </p>
      </div>
    </footer>
  );
}
