# Task 10 — Press Kit

**Priority:** 9
**Calendar:** W16 (October) — pitch window Oct–Nov
**Depends on:** Task 05 (approved language); September pilot event (first real photos/proof)
**Status:** not started

## Goal

Everything a Jacksonville journalist needs to write the story in one folder.
Target outlets: Jacksonville Business Journal, News4Jax (good-news segments),
Florida Times-Union. Angle: "Jacksonville nonprofit racing to pack 5,000 boxes
by New Year's Eve."

## Deliverables

Create `docs/press/`:

1. **`press-release.md`** — standard AP-style release:
   - Headline + subhead, dateline JACKSONVILLE, Fla.
   - Lede: 5,000 boxes by Dec 31, what a Spark Box is, who receives them
   - Verified numbers only (`metrics.ts`) + campaign goal framing
   - Quote slots: Maureen (ED) and one corporate sponsor —
     `TODO: leadership confirm` actual quotes, never draft words into their mouths
     as final (a suggested draft clearly marked "DRAFT FOR APPROVAL" is fine)
   - Boilerplate paragraph (reusable everywhere) + media contact from `org.ts`
2. **`fact-sheet.md`** — one page: org identity (EIN, 501(c)(3), Candid
   Platinum), four programs (pillar lines verbatim from `programs.ts`), verified
   metrics with as-of dates, campaign at a glance, leadership names/titles from
   `leadership.ts`.
3. **`media-targets.md`** — outlet, desk/segment, submission path (generic
   newsroom emails researchable; named journalists `TODO: Lucas confirms`),
   pitch angle per outlet, and a 3-sentence email pitch template.
4. **`assets-checklist.md`** — what Lucas must gather: pilot-event photos
   (horizontal, high-res), box beauty shot, leadership headshots (exist in
   `public/images/about/`), logo files.

## Acceptance criteria

- [ ] Release fits one page; boilerplate ≤75 words
- [ ] Zero unverified claims; every number traceable
- [ ] Quote slots clearly marked as requiring approval
- [ ] TODO index at end

## Do NOT

- Fabricate quotes as final copy, invent media relationships, or promise
  exclusives
