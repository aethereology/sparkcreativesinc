# Task 02 — Donate Page Campaign Mode

**Priority:** 2
**Calendar:** W2 (Jul 13)
**Depends on:** Task 01 (`src/content/campaign.ts`)
**Status:** ✅ done (2026-07-04 — fact-guardian reviewed; zero payment-code changes needed)

## Goal

Upgrade `/donate` and `/thank-you` for the campaign without disturbing the
working Stripe flow (Stripe is LIVE in production — treat payment logic as
load-bearing).

## Deliverables

1. **Campaign designation.** Add a "5,000 Boxes Campaign" designation to
   `src/content/donation.ts` (`designations` + `designationDefaults`, suggested
   default $150 = one box). Confirm how designation flows into Stripe metadata
   in `src/lib/stripe.ts` / the API route — extend metadata only, no flow changes.
2. **Match banner** on /donate reusing the Task 01 component (renders only when
   `campaign.match.active`).
3. **EIN visibility.** Display "SparkCreatives Inc · EIN 33-4477854 · 501(c)(3)"
   near the donate form, sourced from `org.ts`. Rationale: multiple unrelated
   "Spark Creative(s)" nonprofits exist; donors must be able to verify.
4. **Employer-match nudge** on `/thank-you`: one line — "Many employers match
   donations. Search your company's giving portal for SparkCreatives Inc,
   EIN 33-4477854." Link to the matching page (task 04) behind a TODO/flag until
   it exists.
5. **Box framing.** Where amount hints exist (`amountHints`), ensure $150 reads
   as "= one Spark Box" consistent with campaign copy.

## Acceptance criteria

- [ ] typecheck / lint / build pass
- [ ] A test donation flow reaches Stripe checkout exactly as before (use test
      keys locally; do NOT touch production keys)
- [ ] New designation appears and pre-selects $150
- [ ] EIN visible on /donate; match nudge on /thank-you
- [ ] Both themes verified

## Do NOT

- Modify webhook handling, receipt email logic, or amount validation
  (`minAmount`/`maxAmount`) — read `src/lib/stripe.ts` and the API routes to
  understand the flow before adding metadata
- Claim any donation is matched (match is inactive until September)
