# The Architect’s Daily

A public-source technology and architectural intelligence archive built with Astro and Starlight. Native full-text search, latest edition, archive, topic index and the Architect’s Radar update at each static build.

## Development

Node.js 24 is required. Run `npm ci`, `npm run dev`, and `npm run build`. Use `npm run preview` to test the production search index.

## Add an edition

Copy `templates/briefing.md` to `src/content/docs/briefings/YYYY/MM/YYYY-MM-DD.md`. Set the quoted ISO edition date and include unique, descriptive, stable topic tags, a brief executive summary array, and the radar takeaway. Use the exact date-based path; update an existing edition rather than create a duplicate.

The index, topic pages, archive, sidebar and search automatically pick up the new file. No changes to application code are required.

## Publishing

In repository **Settings → Pages**, select **GitHub Actions** as the source. The included workflow rebuilds and deploys on pushes to main or via **Run workflow**. The workflow determines the GitHub Pages base path from the Pages configuration.

## Editorial and privacy policy

This is an independent public-source architecture notebook. Publish public information only, with direct source links, dates and confidence qualifiers. Do not include proprietary information, client information, confidential systems, credentials, employer-specific internal details, or unsupported source claims. Mark speculation and conceptual designs clearly. Prefer official documentation and first-party announcements. Never represent architectural analysis as an institution’s existing implementation or roadmap.

Archived inaugural editions summarize previously delivered briefings; their original source links and qualifications are preserved where available and historical claims have not been freshly re-verified during import.

## Daily automation

A single daily task produces the briefing and commits its public-safe version to the dated Markdown path on main. GitHub Actions builds and deploys. The task should report the commit and publication status accurately and preserve the existing 7 AM Eastern schedule.
