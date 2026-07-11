# Task 03 — Corporate Sponsorship Page (`/sponsor`)

**Priority:** 3
**Calendar:** W2 (Jul 13)
**Depends on:** Task 01
**Status:** ✅ done (2026-07-04 — fact-guardian + brand-qa reviewed; tier names/inclusions still TODO leadership confirm)

## Goal

A page that sells corporate packing-event sponsorships — the campaign's largest
cash channel ($90k target). Audience: Jacksonville HR/CSR decision-makers who
received a warm intro and clicked through. The page's one job: get them to book
a 20-minute call.

## Deliverables

1. **`/sponsor` route** (or under `/get-involved/` if that tree fits the IA
   better — check `nav.ts` and existing routes, pick one, be consistent):
   - Pitch: your team packs Spark Boxes at your office (2 hours, hands-on,
     photo-rich), boxes go to local families/schools; ESG + team-building in one.
   - **Three tiers at $10k / $15k / $25k.** Box counts and inclusions per tier:
     `TODO: leadership confirm` — render placeholder structure with the dollar
     amounts and clearly-marked TODO inclusions rather than invented specifics.
   - What sponsors get: event photos, impact report with their boxes' destination,
     logo on the campaign page milestone (only if leadership confirms this offer —
     TODO).
   - Credibility strip: 501(c)(3), EIN, Candid Platinum Transparency Seal 2026
     (all from `org.ts`), verified metrics from `metrics.ts`.
   - CTA: email `ignite@sparkcreativesinc.org` with a prefilled subject
     (mailto) AND/OR the existing contact form with a "sponsorship" subject —
     inspect `src/app/contact` and the contact API route; reuse, don't rebuild.
2. Add the sponsor CTA to `ctas.ts` if no suitable one exists (check
   `cta.partner` first).
3. Link from campaign hub (task 01) "sponsor a packing event" card.

## Acceptance criteria

- [ ] typecheck / lint / build pass; both themes
- [ ] No invented tier inclusions — TODOs visible and greppable
- [ ] Contact path works end-to-end locally (form submission logs to console
      without RESEND_API_KEY — that's expected dev behavior)
- [ ] Schema.org markup via `src/lib/schema.ts` if a suitable type exists

## Do NOT

- Invent sponsor logos, testimonials, or past corporate events (none exist yet;
  the September pilot creates the first proof — leave a content slot for it)
