import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SiteShell } from "@/components/SiteShell";
import { SITE_NAME, SITE_URL } from "@/lib/metadata";

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_NAME,
    template: "%s — Darcy McCabe",
  },
  description:
    "Darcy McCabe is a Senior Product Designer specializing in complex enterprise products, developer experiences, fintech, and accessible design systems.",
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_US",
    title: SITE_NAME,
    description:
      "Darcy McCabe is a Senior Product Designer specializing in complex enterprise products, developer experiences, fintech, and accessible design systems.",
    url: "/",
  },
  twitter: {
    card: "summary",
    title: SITE_NAME,
    description:
      "Darcy McCabe is a Senior Product Designer specializing in complex enterprise products, developer experiences, fintech, and accessible design systems.",
  },
};

/**
 * Runs before first paint so a saved light-theme choice doesn't flash dark.
 * Dark is the default, rendered on the server.
 */
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark"){document.documentElement.dataset.theme=t;}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // suppressHydrationWarning: the theme script and browser extensions change
    // attributes on <html> before React hydrates. This only silences attribute
    // mismatches on this one element.
    <html
      lang="en"
      className={`h-full ${sans.variable}`}
      data-theme="dark"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
