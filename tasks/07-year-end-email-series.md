# Task 07 — Year-End Email Series

**Priority:** 8
**Calendar:** W14–15 (October) — draft copy can start earlier
**Depends on:** Tasks 01, 02 live; match donor status known (Sep)
**Status:** not started

## Goal

The December campaign's email machinery: copy + sendable templates. The repo
already sends transactional email via Resend (`src/lib/resend.ts`,
`src/lib/email-templates.ts`) — study those patterns first; match their
structure and tone.

## Deliverables

1. **`docs/campaign/email-series.md`** — full copy for:
   - E1 (Nov 24): Story + campaign progress + "match coming" teaser
   - E2 (Dec 1, GivingTuesday): Match live — every gift doubled
   - E3 (Dec 8): Progress + milestone + one concrete box story
   - E4 (Dec 15): Impact recap + what $150 does
   - E5 (Dec 29–31): Deadline urgency + tax-deduction reminder + EIN
   - GivingTuesday social captions (3 variants) for Lucas
   Each: subject line (+1 A/B alternate), preview text, body, single CTA to
   /campaign or /donate.
2. **Template implementation** in the codebase following the existing
   `email-templates.ts` pattern — parameterized (progress numbers from
   `campaign.ts` passed in at send time, never hardcoded). How sends are
   triggered (manual script vs. Resend broadcast/audiences) —
   inspect what exists, recommend the smallest workable approach in the doc,
   flag anything requiring a Resend plan decision to leadership.
3. **Receipt PS:** add the employer-match nudge line (task 02 copy) to the
   donation receipt template if not already present.

## Acceptance criteria

- [ ] typecheck / lint pass; templates render with sample data (Resend logs to
      console without API key locally — verify that path)
- [ ] Match copy in E2 gated on `campaign.match.active` — if no match donor
      landed, E2 has a no-match fallback version (write both)
- [ ] Every email: one CTA, EIN in footer, unsubscribe note placeholder
      (`TODO: leadership confirm` list-management approach)
- [ ] No invented stories — story slots marked for real content

## Do NOT

- Send anything, create Resend audiences, or touch production env
- Promise "matched" before the match is signed
