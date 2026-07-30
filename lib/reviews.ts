import googleData from "@/data/google.json";
import trustpilotData from "@/data/trustpilot.json";

export type ReviewSource = "Google" | "Trustpilot";
export type Review = {
  id: string;
  source: ReviewSource;
  reviewer: string;
  date: string;
  title?: string;
  body: string | null;
  rating: 5;
  url: string;
};

type GoogleRecord = { review_id: string; reviewer_name: string; displayed_date: string; body: string | null; star_rating: number; source: string };
type TrustpilotRecord = { id: string; reviewer_display_name: string; publication_date: string; title: string; body: string; canonical_url: string; rating: number };

const google: Review[] = (googleData as GoogleRecord[]).map((review) => ({
  id: review.review_id,
  source: "Google",
  reviewer: review.reviewer_name,
  date: review.displayed_date,
  body: review.body,
  rating: 5,
  url: review.source,
}));

const trustpilot: Review[] = (trustpilotData as TrustpilotRecord[]).map((review) => ({
  id: review.id,
  source: "Trustpilot",
  reviewer: review.reviewer_display_name,
  date: new Intl.DateTimeFormat("en-US", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" }).format(new Date(review.publication_date)),
  title: review.title,
  body: review.body,
  rating: 5,
  url: review.canonical_url,
}));

export const reviews: Review[] = Array.from(
  { length: Math.max(google.length, trustpilot.length) },
  (_, index) => [google[index], trustpilot[index]].filter(Boolean) as Review[],
).flat();
export const reviewCounts = { Google: google.length, Trustpilot: trustpilot.length, total: reviews.length } as const;
