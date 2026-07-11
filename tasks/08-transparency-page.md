# Task 08 — Transparency Page (`/transparency`)

**Priority:** 10
**Calendar:** W16+ — **blocked until the board comp-policy vote (W7–8)**
**Depends on:** board vote with independent members; Angeline's GIK policy; 990 status
**Status:** blocked

## Goal

Turn governance into a fundraising asset. The org's differentiator is honesty
(Candid Platinum, "never present unverified numbers"). This page is where
skeptical donors, grant officers, and journalists land — and leave satisfied.

## Deliverables

1. **`/transparency` route:**
   - Candid Platinum Transparency Seal 2026 + link to profile (`org.ts` has
     `candidProfileUrl`)
   - Legal identity: name, EIN, 501(c)(3) status, address (from `org.ts`)
   - **Compensation policy** — plain-language summary: independent board
     approval, comparability data, phased salaries. Copy: `TODO: leadership
     confirm` — publish only board-approved language, structure the section now.
   - **GIK valuation policy** — how donated goods are valued (Angeline's policy,
     `TODO`), lbs + FMV reporting.
   - **Cebu accountability** — how overseas spending is documented (summary of
     task 09 kit; per-event reports with receipts and photos).
   - **Financials** — 990 link when filed (`TODO: Angeline confirms status`),
     annual report placeholder.
   - Verified-metrics statement: link to /impact; explain the
     verified/unconfirmed discipline from `metrics.ts` — this codebase already
     practices it; say so publicly.
2. Footer link site-wide (check the footer component for how links are managed).

## Acceptance criteria

- [ ] typecheck / lint / build pass; both themes
- [ ] Nothing published that isn't board-approved or verifiable — TODO sections
      render as honest "coming soon" states, not fake policies
- [ ] Every factual claim traceable to `org.ts`, `metrics.ts`, or a linked source

## Do NOT

- Draft compensation numbers or policy language yourself — structure only
- Publish before the human blockers clear (ship behind no nav link + noindex if
  built early, flag to leadership)
