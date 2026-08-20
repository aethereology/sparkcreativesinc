# MEMORY.md — Session Continuity

**Rule: every Claude Code session updates this file before its final commit.**
Keep it *state-based*, not a diary: overwrite stale facts, append a one-line
entry to the Session Log. This file is auto-loaded via AGENTS.md.

*Last updated: 2026-08-20.*

## The mission

$1M campaign (cash + gifts-in-kind at fair market value) by **Dec 31, 2026**:
~$300k cash + ~$700k GIK, 5,000 Spark Boxes. Funds first paid staff (phased —
ED + PM start Oct 1; full run-rate Jan 2027 from $115k banked runway) plus box
logistics and ops. Kyle (VP/COO) is the user; Maureen (ED) + Mileah (PM) hold
the donor network; capacity is Maureen + Kyle at 15–20 hrs/wk.

## Current state (2026-08-09)

- **Progress:** 84 boxes packed (verified) · $0 cash · $0 GIK · **unchanged
  for 5 weeks.** 5 grants submitted ($28,500 in asks, awaiting decisions),
  5 more drafted (~$31k, awaiting leadership review). ~20.6 weeks to Dec 31;
  required pace is now ~$14.6k cash/wk, ~$34k GIK/wk, ~239 boxes/wk against
  a trailing actual of zero on all three. Re-scope-or-step-change is a
  leadership decision that is now overdue — see `docs/campaign/scorecard.md`.
- **The site is LIVE at https://www.sparkcreativesinc.org** (apex 301s to
  www). Vercel + this repo. Not yet end-to-end verified: no test donation has
  been pushed through Stripe in production and no contact-form submission has
  been confirmed delivered — treat "payments and email work" as an assumption
  until someone transacts $1 and watches the inbox.
- **Weekly fundraising cadence runs itself** — a cloud routine fires Mondays
  7:05am ET and pushes a digest to the *private* ops repo
  `aethereology/sparkcreativesinc-ops` (repo root, one level up from `web/`).
  Read the newest `docs/ops/digests/*.md` there before touching campaign
  numbers. Cycles #1–#3 done. **Cron needs changing `5 11 * * 1` → `5 12 * * 1`
  after ~Nov 1** or the run drifts an hour when DST ends.
- **Digest diffs land in THIS repo and are not applied until pushed.** Cycles
  #2 and #3 both reported the scorecard diff as "never applied"; it had been
  applied locally but never committed, so the cloud clone kept reading stale
  numbers and re-proposing it. Commit and push scorecard edits the same day.
- **Cloud egress is blocked** in the routine's sandbox — WebFetch and
  `api.grants.gov` return 403 (WebSearch works). Three cycles running. So no
  funder deadline or guideline in the 5 grant drafts was read from a primary
  source; every one needs reconfirmation before submission.
- **Live infrastructure:** Stripe (production), Benevity listing (findable by
  EIN 33-4477854 — several name-collision orgs exist, ALWAYS use the EIN),
  Candid 2026 Platinum Seal, FDACS small-charity exemption CH79169
  (expires 2027-06-10; letter at `public/docs/fdacs-compliance-letter.pdf`).
- **Site pages shipped:** `/campaign` (hub + live counter from
  `src/content/campaign.ts`), `/donate` (campaign designation + dormant match
  banner), `/sponsor` (packing-event tiers $10k/$15k/$25k), `/match`
  (EIN-first matching guide). Match banner ships dormant — flips via
  `campaign.match.active` ONLY when a match donor signs.
- **Documents shipped (all in docs/):** case for support, sponsor deck
  (10 slides), Cebu accountability kit (fiscal agreement + expenditure report
  templates), scorecard (44-target pipeline), leadership checklist,
  **14-file governance suite in `docs/legal/`** (bylaws, comp policy, COI,
  retention, financial controls, gift acceptance w/ GIK valuation,
  whistleblower, FDACS memo, receipt templates, matching-challenge terms —
  ALL drafts pending attorney review).

## Task board (tasks/*.md)

| Done ✅ | Remaining |
|---|---|
| 01 campaign hub · 02 donate mode · 03 sponsor page · 04 match page · 05 case for support · 06 sponsor deck · 09 Cebu kit · 11 scorecard | **07** email series (Oct; drafts anytime) · **08** transparency page (blocked: independent directors + comp vote) · **10** press kit (needs Sept pilot photos) · **NEW/unnumbered:** FL disclosure statement (s. 496.411(3), incl. WWW.FDACS.GOV) onto donate/campaign/sponsor pages + Stripe receipts once counsel confirms wording — draft at `docs/legal/donate-page-disclosure-snippet.md` |

## Most urgent (full list: docs/campaign/leadership-checklist.md)

1. **FDACS $50k trigger** — crossing $50k revenue THIS fiscal year voids
   exemption CH79169 → full s. 496.405 registration within 30 days. GIK
   likely counts. Angeline computes crossing date NOW.
2. **The board is THREE directors, not five** — corrected 2026-08-20.
   Verified against `grant_materials/SparkCreatives_Board_of_Directors.pdf`
   (prepared 2026-07-10), which states: "The three directors above constitute
   the full Board of Directors." Directors = **Maureen Ella** (President &
   ED), **Kyle Lamban** (VP & COO), **Angeline Sals** (Secretary & CFO).
   **Mileah Caldeo and Lucas Lamban are volunteer leadership, explicitly
   non-director.** No independents yet; bylaws never adopted. Comp policy
   draft blocks salaries until ≥2 independent directors + comp committee —
   gates October payroll and task 08.
   ⚠️ This line previously read "The 5 execs ARE the board." That was wrong,
   and because agents treat this file as authoritative it propagated into
   funder-facing drafts and caused the cycle-5 honesty gate to flag the
   *correct* 3-person figure as an error. Machine-readable source now lives in
   `src/content/leadership.ts` — use the `board` export, never
   `leadership.length`.
3. ~~**Officer-slate discrepancy**~~ — **RESOLVED 2026-08-20.** The board
   document agrees with `leadership.ts`: Angeline Sals is **Secretary & Chief
   Financial Officer**. The bylaws draft (which said Treasurer, Secretary
   [CONFIRM]) is the outlier and should be conformed to the board document
   before anyone signs it.
4. Cebu fiscal agreement unsigned → keep "will be governed" (committed-future
   tense) everywhere until signed; then upgrade wording (grep the docs).
5. Match-challenge donor ($25–50k, ask by Sept) — the fall's #1 ask.

## How work gets done here (conventions that bite)

- **Next.js 16** — read `node_modules/next/dist/docs/` before Next-specific
  code (AGENTS.md rule). `next-env.d.ts` is generated by the dev server;
  after adding a route, typecheck fails until the route compiles once.
- **Honesty rules:** metrics ONLY from `src/content/metrics.ts`; org facts
  from `org.ts`; never hardcode EIN/numbers in components (incl. metadata
  strings); goals framed as goals; unconfirmed things in committed-future
  tense; TODOs must be VISIBLE in rendered output (blockquotes in .md, not
  HTML comments); banned phrase: "all executives on salary" → "our first paid
  staff, phased responsibly"; $150 is always "suggested", never a price.
- **Review flow (worked extremely well):** build → spawn fact-guardian +
  brand-qa (site) or compliance-sentinel (legal/fundraising) via
  `.claude/agents/*.md` definitions → fix findings → typecheck/lint/build →
  commit → push. Agents catch real issues every single pass.
- **Gotchas:** desktop mega-menu "Get Involved" panel renders the hardcoded
  `helpWays` array in `Header.tsx`, NOT nav.ts children — update both. `cn()`
  is a plain joiner (not tailwind-merge) — Section padding overrides need
  Tailwind v4 important (`pt-10!`). `Button` accepts `target`/`rel` for
  external links. Contact-form inquiry slugs (ctas.ts `?intent=`) must match
  `INQUIRY_TYPES` in ContactForm.tsx via lowercase-hyphen transform.
- **Scorecard discipline:** update `docs/campaign/scorecard.md` topline AND
  `src/content/campaign.ts` in the same commit. Monday ritual; ≥5 asks/week.
- **Git:** committer email is a machine-local one; Kyle may want
  `git config --global user.email kyle@sparkcreativesinc.org`. Push = deploy
  (GitHub → production hosting; verify prod picked up changes after pushing).

## Session log

- **2026-07-03** — Repo installed. $1M gameplan analysis (execution-plan
  artifact: https://claude.ai/code/artifact/d0957421-0f1e-477f-a5e1-66db7c9d3d06).
  Kyle confirmed: cash+GIK definition, salaries goal, Stripe live, no-entity
  Cebu model. 11 task briefs + 10-agent fleet committed.
- **2026-07-04** — Tasks 01, 02, 03, 05 built, reviewed, pushed.
- **2026-07-05** — Benevity confirmed live (Kyle). Tasks 09, 06, 04, 11 done.
  Leadership checklist compiled. Parallel session drafted the `docs/legal/`
  governance suite + flagged the FDACS $50k trigger; fiscal agreement updated
  to 7-year retention + no-transfer-until-report rule. MEMORY.md created and
  wired into AGENTS.md. All committed + pushed + deploy verified.
- **2026-08-20** — Applied cycles #4 + #5 scorecard diffs (cycle #4's had gone
  unpushed, so #5 re-flagged it — same failure twice). **Corrected the board
  headcount repo-wide:** three directors, not five. This file's own "5 execs ARE
  the board" line was the false source; agents read it as authoritative, it
  reached funder-facing drafts, and cycle #5's honesty gate flagged the *correct*
  figure as an error. Added `board` / `volunteerLeadership` /
  `hasIndependentDirectors` exports to `leadership.ts` as the machine-readable
  source. Fixed org-age errors ("two years"/"third year") in four more grant
  drafts. Officer-slate discrepancy resolved in favor of the board document.
- **2026-08-09** — Reconciled cadence cycles #2 (07-27) and #3 (08-03) into
  `docs/campaign/scorecard.md`: grants-submitted 0→5 ($28,500), Jaguars and
  Awesome Foundation stages corrected to `submitted`, Global Fund for Children
  marked fails-eligibility, pace check recomputed to 20.6 weeks. Found and
  fixed the root cause of the recurring "diff never applied" complaint (local
  edit was never committed). Confirmed the site is live on the real domain.
