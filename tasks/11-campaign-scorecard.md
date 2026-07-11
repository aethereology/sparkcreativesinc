# Task 11 — Campaign Scorecard (internal)

**Priority:** 11 (set up in W1, maintained weekly through Dec 31)
**Depends on:** Task 01 (`campaign.ts` shape)
**Status:** ✅ done (2026-07-05 — pipeline pre-seeded with 40+ named targets; weekly Monday workflow documented)

## Goal

The Monday-meeting dashboard. Deliberately NOT a page on the public site and
NOT a web app — a markdown scorecard in the repo that leadership updates weekly
and Claude Code can be asked to update/summarize. Keep the tooling boring; the
discipline is the product.

## Deliverables

1. **`docs/campaign/scorecard.md`** with:
   - **Topline table** (updated weekly): cash raised / $300k · GIK booked (FMV)
     / $700k · boxes packed / 5,000 · prospects asked / 40 · grants submitted /
     15 · asks made this week / ≥5
   - **Weekly log section**: dated entries, one per Monday — wins, stuck items,
     next week's five asks (named)
   - **Pipeline table**: prospect | track (corporate/major/grant/GIK) | owner
     (M/K/A/Mi/L) | stage (identified → intro'd → met → asked → committed →
     received) | amount | next action + date
   - Seed the pipeline with the named targets from `tasks/README.md` build
     context (Jacksonville corporates, foundations, GIK nationals — see the
     execution plan), all at "identified" stage
2. **Update workflow note** at top: every Monday, leadership (or Claude Code on
   request) updates topline + logs the week. When `boxesPacked`/dollars change
   here, mirror them into `src/content/campaign.ts` so the public page stays
   truthful — one commit, both files.

## Acceptance criteria

- [ ] Topline table matches `campaign.ts` field names (no translation friction)
- [ ] Pipeline pre-seeded with ≥30 named targets across all tracks
- [ ] A non-technical teammate could update it by copying last week's block

## Do NOT

- Put donor amounts/personal details beyond name + stage + pledged amount
  (this file is in a git repo — no sensitive personal data, no payment info)
- Build any web UI for this (revisit only if the markdown workflow actually
  breaks down)
