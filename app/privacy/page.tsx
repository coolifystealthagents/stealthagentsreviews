import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy", description: "Privacy information for Stealth Agents Reviews.", alternates: { canonical: "/privacy" } };

export default function PrivacyPage() {
  return <main id="main" className="legal-page">
    <p className="kicker">Site information</p><h1>Privacy</h1><p className="updated">Last updated: July 30, 2026</p>
    <h2>What this site does</h2><p>This site helps people read a curated set of Stealth Agents reviews. You do not need an account to use it.</p>
    <h2>Data we show</h2><p>Review names, dates, ratings, titles, and comments come from public source pages on Google and Trustpilot. Each review has a link back to its source.</p>
    <h2>Search</h2><p>Review search runs in your browser. The site does not send your search words to our server for storage.</p>
    <h2>Basic server logs</h2><p>Our web host may keep basic logs, such as an IP address, browser type, requested page, and time. These logs help keep the site safe and working.</p>
    <h2>Cookies and tracking</h2><p>This site does not add ad trackers or analytics cookies. A site you visit through an outside link may follow its own privacy rules.</p>
    <h2>Questions or review updates</h2><p>If source data changes, the linked source page is the best place to check the latest version. For questions about Stealth Agents, visit <a href="https://stealthagents.com" target="_blank" rel="noopener noreferrer">StealthAgents.com</a>.</p>
  </main>;
}
