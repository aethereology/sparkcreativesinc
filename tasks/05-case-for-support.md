# Task 05 — Case for Support Document

**Priority:** 4
**Calendar:** W2 (Jul 13)
**Depends on:** nothing (document, not site code)
**Status:** ✅ done (2026-07-04 — fact-guardian audited; 4 leadership TODOs must clear before external use)

## Goal

The 2-page master fundraising document. Every grant application, sponsor deck,
and major-gift conversation derives from it. Output is a polished markdown doc
(leadership converts to PDF/print); no site code.

## Deliverables

**`docs/campaign/case-for-support.md`** with this structure:

1. **The problem** — usable materials go to landfills while families lack
   supplies and young people lack creative pathways. Local (Jacksonville) +
   Cebu framing. No statistics unless sourced — if citing landfill/education
   stats, cite a named source or omit.
2. **The model** — the four-program ecosystem in the canonical order from
   `programs.ts` (`ecosystemOrder`): Supply Network → Boxes → Labs → Studio.
   Use the approved `pillarLine` copy verbatim from `programs.ts`.
3. **Traction** — ONLY the four verified metrics from `metrics.ts` (84 boxes,
   217 families, 54 volunteers, 5,880 lbs) + Candid Platinum Transparency Seal
   2026 + 501(c)(3)/EIN from `org.ts`.
4. **The campaign** — 5,000 boxes / $1M (cash + in-kind) by Dec 31, 2026; the
   $300k cash / $700k GIK composition; what the cash funds (boxes logistics,
   first paid staff, 2027 runway). Honest about the phased-salary plan — it's a
   strength, frame it as fiscal discipline.
5. **Use of funds table** — from the execution plan: Q4 payroll $70k, box
   logistics $75k, campaign/ops $40k, 2027 runway $115k.
6. **The ask menu** — $150 one box · $15k corporate packing event ·
   $25–50k matching challenge · product donations at FMV · monthly giving.
7. **Governance & accountability** — Candid Platinum, board expansion underway
   (`TODO: leadership confirm` names/date), GIK valuation policy
   (`TODO: Angeline`), Cebu expenditure documentation (task 09).
8. **Contact block** — from `org.ts`.

Every unconfirmed item: visible `TODO: leadership confirm — <what>` marker.
End the doc with a "TODO index" listing all of them so Angeline/Maureen can
clear them in one pass.

## Acceptance criteria

- [ ] Fits ~2 printed pages of substance (excluding TODO index)
- [ ] Zero unverified numbers presented as fact
- [ ] Program copy matches `programs.ts` verbatim where used
- [ ] Reads aloud well — this gets spoken in meetings, not just read

## Do NOT

- Invent stories, quotes, or beneficiary anecdotes (leadership will supply one
  real story — leave a marked slot)
- Use the phrase "all executives on salary" — the approved framing is "our first
  paid staff, phased responsibly"
