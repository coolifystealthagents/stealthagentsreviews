import type { Metadata } from "next";

export const metadata: Metadata = { title: "Terms", description: "Terms for using Stealth Agents Reviews.", alternates: { canonical: "/terms" } };

export default function TermsPage() {
  return <main id="main" className="legal-page">
    <p className="kicker">Site information</p><h1>Terms</h1><p className="updated">Last updated: July 30, 2026</p>
    <h2>About this collection</h2><p>This site is a curated collection of five-star reviews about Stealth Agents. It does not show the full spread of ratings and should not be read as a full score report.</p>
    <h2>Review words and source data</h2><p>Comments are the reviewers’ own words. Ratings, dates, names, links, and review text may change at the source.</p><p>Google and Trustpilot do not sponsor or endorse this site. Their names are used only to label where a review came from.</p>
    <h2>No promise of results</h2><p>Past comments do not promise the same result for every person. Read the source, do your own checks, and decide what fits your needs.</p>
    <h2>Outside links</h2><p>Links may take you to Google, Trustpilot, Stealth Agents, or another site. We do not control those sites or their content.</p>
    <h2>Fair use</h2><p>You may use this site for lawful, personal research. Do not misuse the site, try to break it, or copy its full collection for resale.</p>
    <h2>Changes</h2><p>These terms and this review collection may be updated. The date at the top shows when these terms were last changed.</p>
  </main>;
}
