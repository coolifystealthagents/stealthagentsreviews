import ReviewExplorer from "@/components/review-explorer";
import { reviewCounts, reviews } from "@/lib/reviews";

const themes = [
  ["01", "Time saved", "Many reviewers say their assistant took work off their plate. They say this gave them more time for bigger goals."],
  ["02", "Clear communication", "Reviewers often praise quick and clear replies. They also mention regular check-ins and helpful support."],
  ["03", "Reliable execution", "Many comments point to steady, careful work. Reviewers often say tasks were done well and on time."],
  ["04", "Matching and onboarding", "Several reviewers talk about a good match from the start. Others say the setup process felt smooth and simple."],
  ["05", "Adaptability", "Reviewers describe assistants who learned fast. Their comments also mention people who adjusted as the work changed."],
  ["06", "Team integration", "Many reviewers write about their assistant as part of the team. They describe close working ties that grew over time."],
  ["07", "Breadth of work", "The comments cover admin work, calls, research, sales, and more. These are tasks named by reviewers in this collection."],
] as const;

export default function Home() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Organization", "@id": "https://stealthagents.com/#organization", name: "Stealth Agents", url: "https://stealthagents.com" },
      { "@type": "WebSite", "@id": "https://stealthagentsreviews.com/#website", name: "Stealth Agents Reviews", url: "https://stealthagentsreviews.com", description: "A curated collection of five-star Stealth Agents reviews." },
      { "@type": "CollectionPage", "@id": "https://stealthagentsreviews.com/#collection", name: "Stealth Agents Reviews", url: "https://stealthagentsreviews.com", isPartOf: { "@id": "https://stealthagentsreviews.com/#website" }, about: { "@id": "https://stealthagents.com/#organization" } },
    ],
  };

  return (
    <main id="main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <section className="hero">
        <div className="hero-orb orb-one" aria-hidden="true" /><div className="hero-orb orb-two" aria-hidden="true" />
        <div className="eyebrow"><span>Curated review collection</span><i aria-hidden="true" /></div>
        <h1>Real words from people who worked with <em>Stealth Agents.</em></h1>
        <p className="hero-lede">Read 164 five-star reviews in one clear place. Search the full comments, check the source, and decide what matters to you.</p>
        <p className="selection-note">This collection intentionally selects five-star reviews only. It does not show Stealth Agents&apos; full rating distribution.</p>
        <a className="primary-button" href="#reviews">Read the reviews <span aria-hidden="true">↓</span></a>
        <div className="stats" aria-label="Review collection totals">
          <div><strong>{reviewCounts.total}</strong><span>Reviews shown</span></div>
          <div><strong>{reviewCounts.Google}</strong><span>From Google</span></div>
          <div><strong>{reviewCounts.Trustpilot}</strong><span>From Trustpilot</span></div>
          <div><strong>5★</strong><span>All reviews displayed</span></div>
        </div>
      </section>

      <aside className="disclosure" aria-labelledby="disclosure-title">
        <div className="disclosure-icon" aria-hidden="true">i</div>
        <div><h2 id="disclosure-title">A note about this collection</h2><p>This site shows only five-star reviews. It is a curated collection, not the full spread of ratings for Stealth Agents.</p><p>Reviewer comments appear in their own words. Ratings, dates, and source data may change. Google and Trustpilot do not sponsor or endorse this site.</p></div>
      </aside>

      <section className="reviews-section" id="reviews" aria-labelledby="reviews-title">
        <div className="section-heading"><div><p className="kicker">The full collection</p><h2 id="reviews-title">Browse every review</h2></div><p>Use the source buttons or search box to find the comments you want. Each card links to its original source.</p></div>
        <ReviewExplorer reviews={reviews} />
      </section>

      <section className="themes-section" id="themes" aria-labelledby="themes-title">
        <div className="themes-intro"><p className="kicker">What reviewers talk about</p><h2 id="themes-title">Themes that come up again and again.</h2><p>These are patterns in the reviewers’ own comments. They are not promises about what every customer will get.</p></div>
        <div className="theme-list">
          {themes.map(([number, title, body]) => <article className="theme" key={number}><span>{number}</span><div><h3>{title}</h3><p>{body}</p></div></article>)}
        </div>
        <aside className="honest-note">
          <span aria-hidden="true">!</span><div><h3>One honest concern</h3><p>A five-star Trustpilot reviewer praised their match but also wrote about concerns over VA pay, freedom with time, and tracking. We include that note because a fair read should not hide concerns inside a positive review.</p><a href="https://www.trustpilot.com/reviews/653a91104f0c9f50fe07b0de" target="_blank" rel="noopener noreferrer">Read the reviewer’s full words on Trustpilot ↗</a></div>
        </aside>
      </section>

      <section className="cta-section">
        <div><p className="kicker">Ready to learn more?</p><h2>See what Stealth Agents can do for your team.</h2><p>Visit the main Stealth Agents site for services, pricing, and a call with their team.</p></div>
        <a className="primary-button light" href="https://stealthagents.com" target="_blank" rel="noopener noreferrer">Visit Stealth Agents <span aria-hidden="true">↗</span></a>
      </section>
    </main>
  );
}
