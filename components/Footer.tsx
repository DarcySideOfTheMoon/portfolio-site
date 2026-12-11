import { CONTACT_EMAIL } from "@/lib/nav";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <p className="site-footer__text">
          Designed in Tumwater, WA ✨ Powered by Next.js, Cursor, and Vercel
        </p>
        <p className="site-footer__links">
          <a href={`mailto:${CONTACT_EMAIL}`}>Email</a>
          <a href="https://www.linkedin.com/in/darcy-mccabe/" target="_blank" rel="noopener noreferrer">
            LinkedIn <span aria-hidden>↗</span>
          </a>
        </p>
      </div>
    </footer>
  );
}
