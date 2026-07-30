"use client";

import { useMemo, useState } from "react";
import type { Review, ReviewSource } from "@/lib/reviews";

type Filter = "All" | ReviewSource;
const PAGE_SIZE = 12;

export default function ReviewExplorer({ reviews }: { reviews: Review[] }) {
  const [filter, setFilter] = useState<Filter>("All");
  const [query, setQuery] = useState("");
  const [visible, setVisible] = useState(PAGE_SIZE);

  const filtered = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase();
    return reviews.filter((review) => {
      const sourceMatch = filter === "All" || review.source === filter;
      const textMatch = !needle || `${review.reviewer} ${review.title ?? ""} ${review.body}`.toLocaleLowerCase().includes(needle);
      return sourceMatch && textMatch;
    });
  }, [filter, query, reviews]);

  const changeFilter = (next: Filter) => { setFilter(next); setVisible(PAGE_SIZE); };
  const changeQuery = (next: string) => { setQuery(next); setVisible(PAGE_SIZE); };
  const shown = filtered.slice(0, visible);

  return (
    <div className="review-explorer">
      <div className="review-tools" aria-label="Review search and filters">
        <div className="filter-group" role="group" aria-label="Filter reviews by source">
          {(["All", "Google", "Trustpilot"] as Filter[]).map((item) => (
            <button key={item} type="button" className={filter === item ? "active" : ""} aria-pressed={filter === item} onClick={() => changeFilter(item)}>{item}</button>
          ))}
        </div>
        <div className="search-wrap">
          <label htmlFor="review-search">Search reviews</label>
          <span aria-hidden="true">⌕</span>
          <input id="review-search" type="search" value={query} onChange={(event) => changeQuery(event.target.value)} placeholder="Name, task, or phrase…" autoComplete="off" />
        </div>
      </div>
      <p className="results-count" aria-live="polite">Showing {Math.min(shown.length, filtered.length)} of {filtered.length} matching reviews</p>
      {shown.length ? (
        <div className="review-grid">
          {shown.map((review) => <ReviewCard key={`${review.source}:${review.id}`} review={review} />)}
        </div>
      ) : (
        <div className="empty-state"><h3>No reviews found</h3><p>Try a shorter search or pick another source.</p><button type="button" onClick={() => { changeQuery(""); changeFilter("All"); }}>Clear search</button></div>
      )}
      {visible < filtered.length && <button className="load-more" type="button" onClick={() => setVisible((count) => count + PAGE_SIZE)}>Show 12 more <span aria-hidden="true">↓</span></button>}
    </div>
  );
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <article className="review-card">
      <div className="card-top">
        <span className={`source source-${review.source.toLowerCase()}`}>{review.source}</span>
        <span className="stars" aria-label="5 out of 5 stars">★★★★★</span>
      </div>
      {review.title && <h3>{review.title}</h3>}
      {review.body && <p className="review-body">{review.body}</p>}
      <div className="review-byline">
        <span className="avatar" aria-hidden="true">{review.reviewer.trim().charAt(0).toUpperCase()}</span>
        <span><strong>{review.reviewer}</strong><small>{review.date}</small></span>
        <a href={review.url} target="_blank" rel="noopener noreferrer" aria-label={`Read ${review.reviewer}'s review at ${review.source}`}>View source <span aria-hidden="true">↗</span></a>
      </div>
    </article>
  );
}
