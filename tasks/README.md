# $1M Campaign — Build Tasks

Task briefs for Claude Code to build the web + document infrastructure for the
**$1M by Dec 31, 2026 campaign** (cash + gifts-in-kind, 5,000 Spark Boxes).
Full strategy: see the execution plan artifact (leadership has the link) and
`docs/campaign/` once produced by these tasks.

## How to use

Open a session and say: `build tasks/01-campaign-hub-page.md`. One task per
session/branch. Each file is self-contained: context, deliverables, acceptance
criteria, and what it must NOT do.

## Global conventions (apply to every task — no exceptions)

1. **Read `AGENTS.md` first.** This repo runs Next.js 16 with breaking changes;
   read the relevant guide in `node_modules/next/dist/docs/` before writing any
   Next-specific code.
2. **Honesty rule.** Never invent metrics, leadership details, or legal claims.
   Verified numbers come from `src/content/metrics.ts` only. Unknowns are marked
   `TODO: leadership confirm` in code comments and visible placeholders.
3. **Single sources of truth.** CTAs from `src/content/ctas.ts`. Org facts from
   `src/content/org.ts`. Programs from `src/content/programs.ts`. Donation
   presets from `src/content/donation.ts`. New campaign numbers go in a new
   `src/content/campaign.ts` (defined in task 01) — never hardcoded in pages.
4. **Brand.** Tokens live in `src/app/globals.css` (warm paper/ink, ember
   primary `--primary`, teal `--accent`). Display font Fraunces, body Hanken
   Grotesk. Match existing pages' component idioms before inventing new ones.
5. **SEO/schema.** Use helpers in `src/lib/seo.ts` and `src/lib/schema.ts` for
   any new public page.
6. **Verify before done.** `npm run typecheck && npm run lint && npm run build`
   must pass; view the page at localhost:3000 in light AND dark themes.

## Build order & dependencies

| Order | Task | Calendar | Depends on |
|-------|------|----------|------------|
| 1 | `01-campaign-hub-page.md` | W2 (Jul 13) | — |
| 2 | `02-donate-page-campaign-mode.md` | W2 (Jul 13) | 01 (campaign.ts) |
| 3 | `03-corporate-sponsorship-page.md` | W2 (Jul 13) | 01 |
| 4 | `05-case-for-support.md` | W2 (Jul 13) | — |
| 5 | `06-sponsor-deck.md` | W2 (Jul 13) | 05 |
| 6 | `04-employer-matching-page.md` | W3–4 (after Benevity listing confirmed) | 01 |
| 7 | `09-cebu-accountability-kit.md` | W3–4 | — |
| 8 | `07-year-end-email-series.md` | W14–15 (Oct) | 01, 02 |
| 9 | `10-press-kit.md` | W16 (Oct) | 05 |
| 10 | `08-transparency-page.md` | W16+ (after board comp vote) | board vote (W7–8) |
| 11 | `11-campaign-scorecard.md` | W1, then weekly | 01 |

## Agent fleet (`.claude/agents/`)

Ten project agents are defined for Claude Code to spawn. Which to use when:

| Agent | Job | Trigger |
|-------|-----|---------|
| `campaign-builder` | Implements tasks/*.md briefs in src/ | "build tasks/NN-…" |
| `fact-guardian` | Audits any public-facing words for invented facts | After EVERY content-producing task, before commit |
| `brand-qa` | Design/theme/a11y review of new pages | After campaign-builder, before merge |
| `grant-scout` | Finds + qualifies grant opportunities | Weekly pipeline refresh; new funder research |
| `grant-writer` | Drafts applications/LOIs from approved language | After a target is qualified and approved |
| `prospect-researcher` | One-page brief on any corporate/foundation/individual | When a name enters the pipeline |
| `pitch-prep` | Pre-meeting one-pager for Maureen/Mileah | 24–48h before any ask meeting |
| `donor-comms` | Emails, social, appeals, thank-yous | Any donor-facing copy need |
| `scorecard-keeper` | Weekly scorecard + campaign.ts sync + pace check | Every Monday; any reported number change |
| `compliance-sentinel` | Flags IRS/FDACS/Schedule F/match-claim issues | Before any launch, publication, or Cebu transfer |

**Standard build flow:** `campaign-builder` → `fact-guardian` + `brand-qa` in
parallel → fix findings → commit.
**Standard fundraising flow:** `grant-scout`/`prospect-researcher` →
(`grant-writer` or `pitch-prep`) → `fact-guardian` + `compliance-sentinel` →
human approves and sends → `scorecard-keeper` records the outcome.
**Monday ritual:** `scorecard-keeper` updates numbers and pace, surfaces the
week's five named asks; spawn `prospect-researcher`/`pitch-prep` for each.

Every agent obeys the honesty rule; reviewer agents (`fact-guardian`,
`brand-qa`, `compliance-sentinel`) are read-only by design — they report,
humans and builder agents fix.

## Human blockers (Claude Code cannot resolve these — flag, don't fake)

- Benevity listing confirmation (Kyle, W1) — blocks task 04 going live
- Board comp-policy vote with independent members (W7–8) — blocks task 08
- Matching-challenge donor secured (Sep) — blocks match banner activation in 01/02
- Per-tier box counts and final tier pricing — blocks final numbers in 03/06
- FDACS registration + 990 status confirmation (Angeline) — blocks legal claims in 05/08
