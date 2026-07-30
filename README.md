# Stealth Agents Reviews

A Next.js App Router site for a curated collection of five-star Stealth Agents reviews from Google and Trustpilot.

## Local use

```bash
npm ci
npm run dev
```

## Quality checks

```bash
npm run validate:data
npm run lint
npm run build
# or all three:
npm run check
```

The data check requires exactly 83 Google reviews, 81 Trustpilot reviews, 164 reviews in total, and a rating of five on every record.

## Production

The project is ready for a Node.js host and includes `nixpacks.toml` for Coolify/Nixpacks. Build with `npm run build` and start with `npm run start`. The Next.js config also creates a standalone production bundle.

Review source snapshots live in `data/google.json` and `data/trustpilot.json`. Keep direct review text unchanged when refreshing those files.
