@AGENTS.md

# HiabMan website: notes for Claude

Live site: https://hiabman.co.nz (Vercel, auto-deploys from `main`). Preview: https://hiabman.vercel.app (noindex on purpose).
Client: HiabMan, owner-operated HIAB truck hire in Auckland, NZ. Built and maintained by The Hawk Tech.

## Rules that always apply
- Never use em dashes in any copy, titles, alt text or schema.
- Copy is conversational, plain and human. Sentence case for headings and buttons. No ALL-CAPS labels, no "→" arrows in links, no "A · B · C" middle-dot strings.
- Pushing to `main` deploys to the live site. Do larger changes on a branch, check the Vercel preview, then merge.
- Never commit secrets. Email credentials live only in Vercel environment variables (see `.env.example` for names).
- Images: WebP, light, SEO-friendly file names in `public/images/`.

## SEO rules (keep these when editing)
- One H1 per page, logical H2/H3 order.
- Titles 60 characters max, meta descriptions 155 max, all unique. Check with a quick crawl after edits.
- Canonicals and sitemap use https://hiabman.co.nz (no www). `www` redirects to the apex in `next.config.ts`.
- `llms.txt` (src/app/llms.txt/route.ts) is generated from the same data files as the pages. robots.ts explicitly allows the major AI crawlers; keep both.
- JSON-LD helpers are in `src/lib/schema.ts` (MovingCompany/LocalBusiness, Service, FAQPage, BreadcrumbList, BlogPosting). Keep schema matching visible content.
- Home page targets "HIAB truck hire Auckland". The HIAB truck hire service page targets "crane truck hire with operator" so the two don't compete.
- Old WordPress URLs are redirected in `next.config.ts`. Don't remove those redirects.

## Where content lives
- Services: `src/lib/services.ts` (8 services). Areas: `src/lib/areas.ts` (19 suburbs, each with unique access notes, tip and FAQs). FAQs: `src/lib/faqs.ts`.
- Blog: categories in `src/lib/blog.ts`, posts in `src/lib/posts/posts-1.ts` and `posts-2.ts` (markdown rendered by `src/lib/markdown.ts`). Banner images in `public/images/blog/`.
- Business details (phone, email, links, reviews): `src/lib/site.ts`.

## Design system
- Fonts: Barlow (body) and Barlow Semi Condensed (headings) via @fontsource.
- Colours in `src/app/globals.css`: paper #f4f5f6, ink #1c232b, steel #56616b, line #dde1e5. Brand red #d90f0f is for primary buttons and small marks only. Keep red sparing.
- Clean and minimal: hairline rows instead of card grids, one hero load animation, prefers-reduced-motion respected.

## Quote form and email
- Form: `src/components/QuoteForm.tsx`, API: `src/app/api/quote/route.ts`.
- Sends through the Hostinger Mail API using `HOSTINGER_MAIL_TOKEN` and `HOSTINGER_MAILBOX_ID` (token is scoped to info@hiabman.co.nz only). SMTP is a fallback only.
- The Mail API cannot set Reply-To, so the lead email has a "Reply to [customer]" button plus Call and Text buttons.
- If sending fails, the form shows "Text these details / Email instead / Call" buttons pre-filled with the visitor's details, so no lead is lost.
- Do not change the info@ mailbox password: the client uses it on their own devices.

## Hack cleanup (Dec 2026)
- The old WordPress site was hacked and Google indexed about 48K spam URLs (/?r=..., /?products/detail/..., /?pc/index_php..., /?category/..., fake shop paths like /goods, /shops, /item, /detail).
- `src/proxy.ts` returns 410 Gone for any query on the home page except tracking params (utm_*, gclid, fbclid and similar, plus Next's _rsc), and for the main fake path families. Don't remove it. If you add a real page whose path starts with one of those words, update the matcher first.
- GSC temporary removals (prefix) were filed on 8 Dec 2026 for the path families. Query-string spam can't be removed by prefix in GSC (it counts as the whole site), so the 410 handles it.

## Open items
- Submit https://hiabman.co.nz/sitemap.xml in Google Search Console.
- E-E-A-T details (operator name/certification, crane capacity, pricing, real job photos) will NOT come from the client (decision, 8 Dec 2026). The optional template in `src/lib/credentials.ts` is in place but deliberately left empty, so the About page and the blog author keep showing the brand. Fill it in only if that decision ever changes; do not re-flag it as missing work.
- The "templated suburb pages" note from the Dec 2026 audit is handled for now by rotating the four truck photos across area pages and dropping the repeated cost FAQ (`src/app/areas/[slug]/page.tsx`). Real per-suburb job photos would be a later upgrade, blocked on the client photos above.
- Map the dataLayer events (call_click, text_click, email_click, form_submit) to GA4 tags in the GTM container GTM-WGP7RRTX. Container loader and event firing are done in code (`src/components/GtmScript.tsx`, `src/components/TrackCta.tsx`, `src/lib/analytics.ts`); only the GA4 destination setup in GTM is left. Setup guide: `docs/gtm-ga4-setup.md`.

## Lead tracking (Google Sheet)
- `/api/track` (src/app/api/track/route.ts) receives lead actions from `recordLead()` in `src/lib/analytics.ts` and appends them to the shared "HiabMan Leads" Google Sheet via `LEADS_WEBHOOK_URL` (a Google Apps Script Web App). Setup: `docs/leads-sheet-setup.md`.
- Recorded events: `call_click`, `text_click` (delegated CTA listener in `src/components/TrackCta.tsx`), `form_submit` and `form_fallback` (`src/components/QuoteForm.tsx`).
- The tracker is fire-and-forget: if `LEADS_WEBHOOK_URL` is unset or the webhook fails, the site keeps working and the failure is logged server-side only.
- `QUOTE_CC_EMAIL` (Vercel env var) CCs every quote lead email to the developer's inbox, so leads are visible to the client and The Hawk Tech.

## Analytics
- Google Tag Manager container: `GTM-WGP7RRTX` (loader in `src/components/GtmScript.tsx`).
- Events pushed to `dataLayer` via `src/lib/analytics.ts` `track()`:
  - `call_click`, `text_click`, `email_click` from `src/components/TrackCta.tsx` (delegated, every tel:/sms:/mailto: link).
  - `form_submit` from `src/components/QuoteForm.tsx` (online path). Fallback text/email taps are covered by `text_click`/`email_click`.
- GA4 tags are configured in the GTM container, not in site code, so the repo stays container-agnostic.
