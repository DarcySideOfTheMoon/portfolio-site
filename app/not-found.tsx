import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <div className="about-layout">
      <section className="about-intro" aria-labelledby="not-found-title">
        <p className="eyebrow">404</p>
        <h1 id="not-found-title" className="about-intro__title">
          Page not found
        </h1>
        <div className="about-prose">
          <p>That page doesn&apos;t exist or has moved.</p>
        </div>
        <div className="about-intro__actions">
          <Link href="/work" className="btn btn--primary">
            Selected work <span aria-hidden>→</span>
          </Link>
          <Link href="/" className="btn btn--outline">
            Home
          </Link>
        </div>
      </section>
    </div>
  );
}
