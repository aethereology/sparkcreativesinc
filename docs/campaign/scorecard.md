# Campaign Scorecard — 5,000 Boxes / $1M by Dec 31, 2026

**Internal working document.** Updated every Monday, 30 minutes, no
exceptions. The one behavioral rule: **five asks per week minimum** once
assets exist. Fundraising stalls are always ask-count stalls.

**Update workflow:** every Monday, update the topline + add a weekly log
entry. When `boxesPacked` or dollar figures change here, mirror them into
`src/content/campaign.ts` (same field names) **in the same commit** so the
public campaign page stays truthful. Privacy rule: names, stages, and pledged
amounts only — no personal contact details, no payment info (this is a git
repo).

---

## Topline (as of 2026-08-25)

| Metric | Now | Target | Field in campaign.ts |
|---|---:|---:|---|
| Cash raised | $0 | $300,000 | `cashRaisedUsd` |
| GIK booked (fair market value) | $0 | $700,000 | `gikBookedUsd` |
| Boxes packed | 84 | 5,000 | `boxesPacked` |
| Prospects asked | 0 | 40 | — |
| Grants submitted | 8 | 15 | — |
| Asks made this week | 3 | ≥5 | — |

## Weekly log

### 2026-08-20 (pm) — TWO APPLICATIONS SENT, $20,000 in new asks

First submissions since 2026-07-10. Six-week send drought over.

- **DanPaul Foundation — $15,000, sent by email.** Verified clean at source; no
  published response timeline, so nothing to wait on. Follow up once at ~90 days
  (2026-11-20) if silent.
- **Kars4Kids — $5,000, submitted via portal.** Ask had been corrected upward
  from $1,500 after reading the funder's own "typically awarded in the amount of
  $5,000" line.
- **Running totals: 7 grants submitted, $48,500 in asks** (was 5 / $28,500).
- Both carry the corrected organizational facts — three-director board,
  ~18-month age, exemption effective 2025-03-27 — so this is also the first pair
  of submissions with no known factual defect.

**The part that matters for this scorecard, stated plainly: neither award can be
banked before Dec 31.** Kars4Kids publishes 4–6 months typical and up to a year,
which puts a decision at Dec 2026–Feb 2027 at the earliest. DanPaul publishes no
timeline. Cash raised stays **$0** and the Dec 31 cash line is untouched by
today's work. Grant applications are the right long game and the pipeline is now
genuinely healthy — but the $300k cash target still rests entirely on gifts and
asks that convert inside 19 weeks. The match-challenge donor ask
(**$25k–$50k, owner M, targeted for September**) is still the single highest-
leverage item on this page and has not moved since W1.

- **Still open:** Jim Moran LOI ($25,000) needs Maureen's review + a SmartSimple
  portal account. Awesome Foundation chapter question unresolved. Angeline's
  FDACS $50k crossing date and the Rotary FDACS question are both into a 4th
  week.

### 2026-08-25 — JIM MORAN LOI SUBMITTED ($25,000). Three applications in five days.

- **Jim Moran Foundation — $25,000 LOI submitted** via SmartSimple (application
  2026-5669). Status notification within **~90 days (~2026-11-23)**; if it is a
  priority fit the Foundation invites a full application and generally conducts
  a **site visit**.
- **Running totals: 8 grants submitted, $73,500 in asks** (was 5 / $28,500 on
  Aug 9). **$45,000 of that went out in the last five days** — DanPaul $15,000
  and Kars4Kids $5,000 on Aug 20, Jim Moran $25,000 today.
- **The six-week send drought is over.** No application had gone out since
  2026-07-10. The constraint was never draft supply; it was the send step.

**What the portal session caught.** The Jim Moran application had been created
earlier and pre-populated with values that would have gone to a funder unread:
operating budget listed as $78,725 (the Spark Boxes program-package figure, not
the org budget — corrected to $42,050); county split claiming 50% Duval / 25%
Palm Beach / 25% Broward, when the organization operates in Duval and Cebu only
(corrected to Duval 100%); a program period running to 2031; and a board chair
name that does not exist. Two figures were also resized to survive scrutiny —
250 boxes at the board's real ~$60 unit cost rather than 100 at a $150
*suggested giving* level, and 60 Spark Studio participants rather than 150,
which would have been nearly 3x the entire volunteer base.

- **Still $0 cash, $0 GIK, 84 boxes — 8 weeks flat.** This entry is the best
  fundraising week on record and it moves none of those three numbers. Nothing
  submitted can be banked by Dec 31: Kars4Kids states 4–6 months and up to a
  year, DanPaul publishes no timeline, and Jim Moran runs ~90 days to
  notification and then a second full-application stage. **18.3 weeks remain.**
- **The match-challenge donor ($25k–$50k, owner M, targeted September) is now
  the only item on this page that can move the Dec 31 cash line.** It has not
  moved since W1. September begins in six days.
- **New standing task: site-visit readiness.** The LOI commits to 250 boxes and
  60 Studio participants against verified lifetime figures of 84 boxes and 217
  families. That gap is the first question a program officer asks. Prepare for
  it now rather than in November.
- **Carried, unresolved into a 4th week:** Angeline's FDACS $50k crossing-date
  calculation — materially more urgent with $73,500 in asks outstanding — and
  the Rotary District 6970 FDACS question.
- **Next five asks:** 1. Match-challenge donor — M — in person before Sep 30 ·
  2. Lucy Gooding — K — phone (904) 635-6441 · 3. Crowley Maritime — K —
  in-kind freight · 4. Catholic parishes / Simbang Gabi — M — outreach now for
  Dec 15–23 · 5. The Pollination Project — K — rolling micro-grant

### 2026-08-20 — cycles #4 (08-10) and #5 (08-17) applied

Both cycles' diffs are folded in here. Cycle #4's was never pushed, so cycle
#5 re-flagged it — the second recurrence of the same failure. **A digest diff
is not applied until it is pushed.**

- **Grants topline unchanged at 5 submitted / $28,500.** Independently
  recounted from `GRANT_TRACKER.md` by cycle #5. No new submission has gone
  out since 2026-07-10 — six weeks.
- **Drafts ready, not sent:** DanPaul ($15,000, verified clean, no deadline,
  **3rd cycle sitting unsubmitted**), Kars4Kids ($5,000, ask corrected up from
  $1,500), Jim Moran LOI ($25,000, drafted cycle #4). Two dead: CF NE Florida
  Capacity Building (ineligible, $100k budget floor) and Captain Planet
  (program absent from the funder's own site).
- **Governance data corrected across the repo (2026-08-20).** The board is
  **three** directors — Maureen Ella, Kyle Lamban, Angeline Sals — with no
  independents. `MEMORY.md` had asserted "the 5 execs ARE the board," which was
  false and, because agents treat that file as authoritative, propagated into
  funder-facing drafts and caused cycle #5's honesty gate to flag the *correct*
  three-person figure as an error. Machine-readable source is now the `board`
  export in `src/content/leadership.ts`.
- **Organizational age corrected in four more drafts** — "two years old" /
  "third year" replaced with the verified ~17 months (exemption effective
  2025-03-27).
- **Three scorecard row mechanisms were mislabeled** (cycle #5): Office Depot's
  "Start Proud!" funds public schools directly, not nonprofits; Wawa Foundation
  is an LOI-gated grant program, not a packing-event sponsor; Truist
  Foundation's decision lands after Dec 31, so it is a 2027 item.
- **Stuck, and it is the same thing every week:** cash $0, GIK $0, boxes 84 —
  **7 weeks flat.** Nothing in the pipeline has moved from `identified`. The
  binding constraint has never been draft supply.
- **Carried unresolved for a 3rd cycle:** the Rotary District 6970 FDACS
  question (must be answered before any club speaking slot that leads to an
  ask) and the FDACS $50k crossing-date calculation, which gets more urgent as
  simultaneous five-figure asks accumulate.
- **Next five asks (named):** 1. DanPaul — **send it** (K) · 2. Kars4Kids —
  confirm the budget split, submit (K) · 3. Jim Moran LOI — Maureen review,
  submit (M) · 4. Catholic parishes / Simbang Gabi Dec 15–23 — outreach must
  start now, not W7–8 (M) · 5. Lucy Gooding — phone (904) 635-6441 (K)

### 2026-08-09 — cycles #2 (07-27) and #3 (08-03) reconciled in one pass

Both cloud cycles fired on schedule; this entry folds both into the live file
rather than backfilling separate W4/W5 blocks retroactively.

- **Wins:** 5 grant applications drafted and awaiting review (~$31k in asks) —
  DanPaul $15,000, CF NE Florida Capacity Building $10,000, CF NE Florida
  Small Organizations $2,000, Captain Planet ecoSolution $2,500, Kars4Kids
  $1,500, all in `docs/campaign/grants/` in the ops repo. 10 new prospect
  briefs across the two cycles. Jim Moran Foundation ($25k–$75k, Duval
  eligible, rolling LOI open until the ~Oct 15 blackout) marked
  `approved to draft` today — next cycle drafts the LOI. Cycle #3 added zero
  tracker rows *on purpose*: every candidate failed a real gate, and the
  agents declined to pad the pipeline.
- **Corrections this pass:** Jaguars Foundation and Awesome Foundation
  pipeline rows moved `identified` → `submitted` (both submitted 2026-07-10;
  the stages had been stale for a month). Global Fund for Children marked
  **fails eligibility today** — it requires a Philippines-registered, locally
  led grantee partner, which SparkCreatives does not have.
- **Stuck:**
  (a) Cash/GIK/boxes still $0 / $0 / 84 — no human has reported a new number
  since 2026-07-03/07-05, now 5 weeks running. This is the single most
  important gap in this file.
  (b) **Cloud egress has been blocked for three straight cycles** — WebFetch
  and `api.grants.gov` return 403 from the sandbox proxy (WebSearch works).
  Consequence: *not one deadline or guideline in the 5 grant drafts was read
  from a primary source.* Reconfirm every one before submitting. The federal
  sweep has never actually run.
  (c) Three submitted grants — Walmart $5k, CF NE Florida Art Ventures $10k,
  FL Division of Arts & Culture $7.5k — have **no row at all** in the pipeline
  tables below. Left as a flag; adding rows is a structural change needing a
  human call on where they belong.
  (d) Hobbs Foundation's possible Aug 1 LOI deadline has passed unconfirmed —
  needs a direct call to establish missed vs. late-submission-possible.
  (e) Publix ambiguity: the new "Publix Super Markets Charities" brief may or
  may not be a different channel from `GRANT_TRACKER.md`'s "Publix Charities"
  row, which is ineligible until ~2030. Confirm before acting on the brief.
  (f) The two CF NE Florida drafts may not be independently stackable —
  resolve with the Foundation before either goes out.
- **Process fix applied today:** cycles #2 and #3 both reported this file's
  diff as "never applied." It *had* been applied locally but never committed
  or pushed, so the cloud run — which clones the public repo — kept reading
  the old numbers and re-proposing the same diff. **A digest diff is not
  applied until it is pushed.**
- **Next five asks (named):**
  1. Jim Moran Foundation — K — $25k–$75k — LOI drafts next cycle, submit before the ~Oct 15 blackout
  2. Lucy Gooding Charitable Foundation — K — $5k–$15k — phone (904) 635-6441 to confirm process; no public portal exists
  3. The Pollination Project — K — $1k — apply (rolling); verify the $500-vs-$1,000 amount and the under-$10k budget rule first
  4. Publix Super Markets Charities — M — $5k–$10k — confirm it's a distinct channel from the ineligible-until-~2030 row first
  5. Crowley Maritime — K — in-kind freight/container — cite the Sponsored by GRACE precedent directly

### 2026-07-22 (cycle #1) — first weekly fundraising-cadence run

- **Wins:** Weekly fundraising cadence activated
  (`docs/ops/weekly-fundraising-cadence.md`) — the previously-idle
  fundraising agents now run on a schedule. This cycle produced 5 prospect
  briefs (Good360, Kids In Need, CSX, Florida Blue Foundation, THE PLAYERS),
  the full year-end email series (E1–E5 + GivingTuesday captions), and 4 new
  grant opportunities on the tracker (Captain Planet ecoSolution, Kars4Kids,
  Max & Victoria Dreyfus, Together Women Rise). Grants-submitted reconciled to
  5 (Walmart, Art Ventures, Jaguars, Awesome Foundation, FL-DAC — all
  submitted 2026-07-10).
- **Stuck:** 0 asks made; every pipeline row is still at "identified." Briefs
  and drafts are prep, not asks. Binding constraint is human review/approval
  capacity, not draft supply.
- **Next cycle's five moves (advance identified → intro'd):** (1) DanPaul
  Foundation — mark `approved to draft`; (2) CF NE Florida Capacity Building
  ($10k) — confirm cycle open, then `approved to draft`; (3) Good360
  membership application (biggest GIK lever); (4) CSX — warm-intro check for a
  packing-event day; (5) THE PLAYERS Red Coats — open the relationship now for
  the May 2027 window.

### 2026-07-06 (W1) — template, copy this block each Monday

- **Wins:** campaign infrastructure shipped (/campaign, /donate, /sponsor,
  /match live; case for support, sponsor deck, Cebu kit drafted); Benevity
  listing live (findable by EIN 33-4477854).
- **Stuck:** —
- **Next week's five asks (named):** *fill from pipeline — nothing moves to
  "asked" without a name and a date here first.*

## Pipeline

Stages: `identified → intro'd → met → asked → committed → received`.
Owners: **M**aureen · **K**yle · **A**ngeline · **Mi**leah · **L**ucas.

### Corporate — Jacksonville (packing-event sponsorships, $10k–$25k)

| Prospect | Owner | Stage | Amount | Next action · date |
|---|---|---|---|---|
| Publix Super Markets Charities | M | identified | $5k–$10k | Warm-intro check at W3 network mapping |
| Southeastern Grocers (Winn-Dixie) | M | identified | $15k | Warm-intro check at W3 network mapping |
| CSX | M | identified | $15k–$25k | Warm-intro check at W3 network mapping |
| FIS | M | identified | $15k–$25k | Warm-intro check at W3 network mapping |
| Fidelity National Financial | M | identified | $15k–$25k | Warm-intro check at W3 network mapping |
| Fanatics | Mi | identified | $10k–$15k | Warm-intro check at W3 network mapping |
| Landstar | Mi | identified | $10k–$15k | Warm-intro check at W3 network mapping |
| Regency Centers | Mi | identified | $10k–$15k | Warm-intro check at W3 network mapping |
| EverBank | M | identified | $15k–$25k | Warm-intro check at W3 network mapping |
| VyStar Credit Union | M | identified | $10k–$15k | Warm-intro check at W3 network mapping |
| Florida Blue Foundation | M | identified | $15k–$25k | Research application cycle first |
| Availity | Mi | identified | $10k | Warm-intro check at W3 network mapping |
| Miller Electric | Mi | identified | $10k | Warm-intro check at W3 network mapping |
| Haskell | Mi | identified | $10k | Warm-intro check at W3 network mapping |
| Acosta | Mi | identified | $10k | Warm-intro check at W3 network mapping |
| JEA | K | identified | $10k | Community-relations inquiry |
| Firehouse Subs (HQ Jax) | K | identified | $10k | Community-relations inquiry |
| Baptist Health (CSR) | M | identified | $10k–$15k | Warm-intro check at W3 network mapping |
| Mayo Clinic Jacksonville (CSR) | M | identified | $10k–$15k | Warm-intro check at W3 network mapping |
| Wawa Foundation (FL stores) | K | identified | $5k–$10k | Check application window |

### Sports & regional philanthropy

| Prospect | Owner | Stage | Amount | Next action · date |
|---|---|---|---|---|
| Jacksonville Jaguars Foundation | M | **submitted** (2026-07-10, per GRANT_TRACKER.md) | $5,000 | Await decision (pays Aug per tracker). Relationship follow-up: Peter Racine, President |
| THE PLAYERS Championship (PGA Tour) | M | identified | $10k–$25k | Verify grant cycle (large NE-FL grantmaker) |
| Delores Barr Weaver funds @ Community Foundation for NE Florida | M | identified | $10k–$25k | Verify current process at CFNEFL |

### Grants — foundations (owner drafts via grant-writer; verify eligibility first)

| Prospect | Owner | Stage | Amount | Next action · date |
|---|---|---|---|---|
| Hobbs Foundation (FL child development) | K | identified | $5k–$15k | Draft in batch 1 (W4) |
| Lucy Gooding Charitable Foundation (Jax, children) | K | identified | $5k–$15k | Verify process, batch 1 |
| Rayonier Advanced Materials Foundation | K | identified | $5k–$10k | Verify cycle, batch 2 |
| Bank of America Charitable Foundation (regional) | K | identified | $10k–$25k | Check open cycle, batch 2 (W11–13) |
| Truist Foundation (regional) | K | identified | $10k–$25k | Check open cycle, batch 2 |
| Wells Fargo Foundation (regional) | K | identified | $10k–$25k | Check open cycle, batch 2 |
| Community Foundation for Palm Beach & Martin Counties — Summer Program Grant | K | identified | up to $75k | **Verify geographic eligibility first** (deadline believed Dec 19 — reconfirm) |
| Global Fund for Children (grassroots, fits Cebu) | K | identified — **fails eligibility today** (found 2026-08-03) | ~$12k | **Do not draft.** GFC requires the grantee partner itself be Philippines-registered and locally led; SparkCreatives has no Cebu-registered entity. Same gate already logged for Metrobank HEAL and Partnership for Youth. Hold pending a Cebu partner entity, or reclassify to relationship-first — leadership call |

### Micro-grants (fast, low-effort)

| Prospect | Owner | Stage | Amount | Next action · date |
|---|---|---|---|---|
| Awesome Foundation Jacksonville | K | **submitted** (2026-07-10, per GRANT_TRACKER.md) | $1k | Await monthly chapter vote. **Unresolved 2 cycles running:** no active Jacksonville chapter found in the foundation's own directory (only Miami/Orlando/Gainesville/Key West show active in FL) — verify which chapter actually received the application |
| The Pollination Project | K | identified | $1k | Apply July (rolling) |

### Gifts-in-kind (the $700k engine)

| Prospect | Owner | Stage | Amount (FMV) | Next action · date |
|---|---|---|---|---|
| Good360 (membership) | K | identified | $100k+ | Membership application (W3) |
| Kids In Need Foundation | K | identified | $50k+ | Resource-network application (W3) |
| Matter | K | identified | $25k+ | Intro inquiry (W5–6) |
| Crayola | K | identified | $25k+ | Product-donation inquiry (W5–6) |
| Lakeshore Learning | K | identified | $25k+ | Product-donation inquiry (W5–6) |
| Office Depot (FL HQ) | K | identified | $25k+ | Surplus-program inquiry (W5–6) |
| Staples | K | identified | $10k+ | Store/regional inquiry (W5–6) |
| Michaels (local stores) | Mi | identified | $5k+ | Store-manager visits (W5–6) |
| Amazon Jacksonville fulfillment | K | identified | $25k+ | Community team inquiry (donates via Good360) |
| Target / Walmart (local stores) | Mi | identified | $5k+ | Store-level donation requests |
| Crowley Maritime | K | identified | in-kind freight | Ask: donated container/freight capacity |

### Cebu & diaspora

| Prospect | Owner | Stage | Amount | Next action · date |
|---|---|---|---|---|
| Rotary District 6970 clubs | M | identified | $5k–$25k | Speaking-slot requests (W4) — global grants need the Cebu kit signed |
| Fil-Am associations of NE Florida | Mi | identified | $2k–$10k | Partnership outreach (W7–8) |
| Catholic parishes (Jax) | Mi | identified | $2k–$5k | Outreach (W7–8) |
| LBC / balikbayan forwarders | K | identified | in-kind freight | Discount/donation ask |

### Major gifts & match (individuals — names go here after W3 network mapping)

| Prospect | Owner | Stage | Amount | Next action · date |
|---|---|---|---|---|
| *Match-challenge donor (top priority of the fall)* | M | — | $25k–$50k | Identify from Maureen's top-20 at W3 mapping; ask in person by Sep |
| *Top-20 list, Maureen* | M | — | $10k–$25k each | W3 network-mapping session |
| *Top-20 list, Mileah* | Mi | — | $10k–$25k each | W3 network-mapping session |

> Amount columns are planning ranges, not commitments or verified funder
> capacity — refine each one during research (prospect-researcher briefs).

## Pace check (compute each Monday)

Weeks remaining to Dec 31: **18.3** (from Aug 25; was 25 at W1 launch on
Jul 6). Required average pace, recomputed against zero reported progress:
**~$16,393 cash/week · ~$38,251 GIK/week · ~269 boxes/week**. The required
rate climbs every week the actuals stay flat. Flag any track >20% behind pace
in the weekly log — the Monday meeting exists to hear it.

**Actual trailing pace: $0/week cash, $0/week GIK, 0 net boxes/week** (84
total, unchanged since 2026-07-03/07-05). All three tracks are effectively
100% behind pace — flagged in every cycle since #1 and unresolved five weeks
running. Either a step-change in ask volume is coming, or the
$300k/$700k/5,000-box goal needs a formal board-level re-scope. This is a
leadership decision, not an agent problem, and it is overdue.

**Cycle-1 pace flag (2026-07-22, kept for history):** cash $0, GIK $0, boxes 84 — all three tracks are
effectively at zero against a target needing five figures per week, so every
track is >20% behind and the gap compounds weekly. The constraint is getting
asks in front of donors, not producing materials (this cycle proved materials
can be generated fast). Translation: approvals + outreach are now the
bottleneck, and the $300k/$700k/5,000 targets are not reachable on linear pace
without either a step-change in ask volume or a formal re-scoping of the
Dec 31 goal. Recommend leadership treat the goal as stretch/aspirational and
set a realistic internal floor.
