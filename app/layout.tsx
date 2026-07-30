import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

const siteUrl = "https://stealthagentsreviews.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Stealth Agents Reviews | Curated Five-Star Collection", template: "%s | Stealth Agents Reviews" },
  description: "Read a curated collection of 164 five-star Stealth Agents reviews from Google and Trustpilot, with clear source links and disclosure.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website", url: siteUrl, siteName: "Stealth Agents Reviews",
    title: "Stealth Agents Reviews | Curated Five-Star Collection",
    description: "Read 164 curated five-star reviews from Google and Trustpilot.",
  },
  twitter: { card: "summary_large_image", title: "Stealth Agents Reviews", description: "A curated five-star review collection." },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">Skip to main content</a>
        <header className="site-header">
          <div className="nav-wrap">
            <Link className="brand" href="/" aria-label="Stealth Agents Reviews home">
              <span className="brand-mark" aria-hidden="true">S</span>
              <span>Stealth Agents <strong>Reviews</strong></span>
            </Link>
            <nav aria-label="Main navigation">
              <Link href="/#reviews">Reviews</Link>
              <Link href="/#themes">Themes</Link>
              <a className="nav-cta" href="https://stealthagents.com" target="_blank" rel="noopener noreferrer">Visit Stealth Agents <span aria-hidden="true">↗</span></a>
            </nav>
          </div>
        </header>
        {children}
        <footer>
          <div className="footer-grid">
            <div><div className="brand footer-brand"><span className="brand-mark" aria-hidden="true">S</span><span>Stealth Agents <strong>Reviews</strong></span></div><p>A curated collection made to help you read five-star Stealth Agents reviews in one place.</p></div>
            <div><h2>Explore</h2><Link href="/#reviews">All reviews</Link><Link href="/#themes">Review themes</Link><a href="https://stealthagents.com" target="_blank" rel="noopener noreferrer">StealthAgents.com ↗</a></div>
            <div><h2>Site</h2><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></div>
          </div>
          <div className="footer-bottom"><span>© {new Date().getFullYear()} Stealth Agents Reviews</span><span>Not sponsored by Google or Trustpilot.</span></div>
        </footer>
      </body>
    </html>
  );
}
