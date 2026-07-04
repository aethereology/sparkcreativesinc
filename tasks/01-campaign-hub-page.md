# Task 01 — Campaign Hub Page (`/campaign`)

**Priority:** 1 (build first — everything else references it)
**Calendar:** W2 (Jul 13)
**Status:** ✅ done (2026-07-04, commit 34bff20 — fact-guardian + brand-qa reviewed)

## Goal

A public campaign landing page that makes the 5,000-box / $1M goal visible,
shows live progress, and routes visitors to the four ways to give. This is the
page every email, social post, and pitch links to.

## Deliverables

1. **`src/content/campaign.ts`** — new single source of truth for campaign state:
   - `goal`: `{ boxes: 5000, cashUsd: 300_000, gikUsd: 700_000, deadline: "2026-12-31" }`
   - `progress`: `{ boxesPacked, cashRaisedUsd, gikBookedUsd, lastUpdated }` —
     initialize `boxesPacked` from the verified 84 in `metrics.ts`; dollars start
     at 0 with `lastUpdated` dated. Leadership updates this file weekly (keep the
     shape trivially editable; comment each field).
   - `match`: `{ active: false, sponsorName?, amountUsd?, endsAt? }` — OFF until
     the September match donor is secured.
   - `milestones`: array of `{ boxes, label, reachedAt? }` (1,000 / 3,000 / 5,000).
   - Design note: this file is the manual v1. Structure it so a later API/Aethelo
     integration can replace the import without touching page components.
2. **`/campaign` route** with:
   - Hero: campaign framing ("Turn surplus into opportunity" thesis → 5,000 boxes),
     deadline, progress toward boxes goal as the primary visual.
   - Progress section: boxes packed (big number), cash raised, GIK booked —
     clearly labeled as two different kinds of giving. Show `lastUpdated`.
   - Match banner component: renders ONLY when `match.active` (build it now,
     ships dormant).
   - Four ways to give, using existing CTAs from `ctas.ts`: donate (→ /donate),
     sponsor a packing event (→ task 03 page), donate goods (→ existing goods CTA),
     employer matching (→ task 04 page; link may be added later — use a feature
     flag or leave a clearly marked TODO).
   - Milestones strip (1,000 / 3,000 / 5,000 boxes).
3. Navigation: add Campaign entry to `src/content/nav.ts` (check how the
   mega-menu consumes it — recent commit "floating-pill mega-menu").
4. Metadata + OpenGraph via `src/lib/seo.ts`; consider a simple OG image later
   (do not block on it).

## Acceptance criteria

- [ ] `npm run typecheck && npm run lint && npm run build` pass
- [ ] Page renders correctly in light and dark themes
- [ ] Zero hardcoded numbers in components — everything from `campaign.ts`
- [ ] Match banner hidden with `match.active = false`, correct when toggled true
- [ ] Mobile layout works (test at 375px width)
- [ ] All links resolve; links to not-yet-built pages are flagged as TODOs, not broken

## Do NOT

- Invent progress numbers, donor names, or a match sponsor
- Add a live-updating counter animation that implies real-time data (the data is
  weekly-manual; an on-load count-up animation to the real value is fine)
- Touch Stripe code
