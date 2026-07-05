# Task 04 — Employer Matching Page (`/match`)

**Priority:** 6
**Calendar:** W3–4 — build only AFTER Kyle confirms the Benevity listing is live
**Depends on:** Task 01; **human blocker:** Benevity registration (Kyle, W1)
**Status:** ✅ done (2026-07-05 — Benevity listing confirmed live by Kyle + verified by EIN search; fact-guardian + brand-qa reviewed. Other platform listings still TODO leadership confirm)

## Goal

Make matched giving effortless and — critically — make sure matched dollars
reach the RIGHT org. Several unrelated nonprofits are named "Spark Creative(s)";
at least one ("SPARK CREATIVES", Lynnwood WA) appears in Benevity search results.

## Deliverables

1. **`/match` route:**
   - How matching works in 3 steps (donate → search employer portal → submit).
   - **The identity block, impossible to miss:** legal name "SparkCreatives Inc",
     EIN 33-4477854, Jacksonville FL — with explicit warning copy: "Several
     organizations have similar names. Verify the EIN before submitting your
     match request." All values from `org.ts`.
   - Platform list: Benevity, YourCause, Bright Funds, Millie, POINT — with
     generic search instructions (exact listing URLs: `TODO: leadership confirm`
     once registrations propagate).
   - Optional: Double the Donation search-widget embed IF leadership buys a
     subscription — gate behind an env var (`NEXT_PUBLIC_DOUBLEDONATION_KEY`),
     render graceful fallback copy without it. Do not fake the widget.
2. Link from /thank-you nudge (task 02) and campaign hub ways-to-give (task 01) —
   remove the TODOs left there.
3. Volunteer-hours angle: many portals also grant $ for volunteer hours; one
   sentence pointing volunteers to log hours (54 volunteers is real leverage).

## Acceptance criteria

- [ ] typecheck / lint / build pass; both themes
- [ ] EIN block above the fold on mobile
- [ ] No platform listing URL published without confirmation it resolves to the
      correct org
- [ ] Task 01/02 TODO links to this page resolved

## Do NOT

- Claim the org is listed on any platform until confirmed
- Publish matching-gift dollar estimates
