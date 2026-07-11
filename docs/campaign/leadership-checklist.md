# Leadership Checklist — Campaign Blockers & Confirmations

*Compiled 2026-07-05 for Maureen. Every item below is something the campaign
infrastructure is built and waiting on — Claude Code cannot resolve these, and
several gate external use of finished materials. Sources: TODO markers across
the site, docs/campaign/, docs/cebu/, and tasks/.*

> **Updated 2026-07-05:** a full governance suite now exists as attorney-ready
> drafts in `docs/legal/` (bylaws, comp policy, COI, retention, financial
> controls, gift acceptance w/ GIK valuation, whistleblower, FDACS memo,
> receipt templates, matching-challenge terms). Several items below changed
> from "create X" to "counsel reviews the draft of X."

## 🔴 Do first — these gate money moving

| # | Item | Owner | Why it's urgent |
|---|---|---|---|
| 1 | **FDACS $50k trigger:** we hold small-charity exemption CH79169 (expires 2027-06-10), but crossing **$50k total revenue this fiscal year voids it** and requires full s. 496.405 registration **within 30 days** (s. 496.406 F.S.). GIK likely counts toward the $50k. Compute the expected crossing date NOW and pre-stage the filing — do not wait for October | Angeline | With a $1M campaign live, this trigger is expected within weeks; soliciting unregistered after crossing is a legal exposure |
| 2 | **Confirm 990 filing status** (filed? which form? fiscal year?) | Angeline | Grant applications ask; also determines Schedule F handling (Schedule F attaches to the full 990 only) |
| 3 | **Recruit ≥2 independent directors + form the Compensation Committee** | Maureen | The 5 execs ARE the board and all are prospective salary recipients — the drafted comp policy (`docs/legal/compensation-policy.md`) blocks any salary approval until this is done. Gates October payroll AND task 08 |
| 4 | **Attorney review → board adopts the governance suite** (bylaws first — none were ever adopted — then comp policy, COI, retention, financial controls, gift acceptance, whistleblower) | Maureen + attorney | Everything in `docs/legal/` is DRAFT until counsel reviews and the board votes; attorney is available per Kyle |
| 5 | **Name the Cebu receiving party** (person or org, legal name) → OFAC screen | Maureen / Kyle | Gates the fiscal agreement (#6); determines Schedule F Part II vs III treatment |
| 6 | **Attorney review of the Cebu kit** (docs/cebu/ — checklist in its README) → **sign the fiscal agreement** | Maureen | Gates the next transfer to Cebu; upgrades "will be governed" → "are governed" in the case for support and deck slide 9 |
| 7 | **Confirm Schedule F thresholds + record retention with the tax preparer** (Part II/III grant thresholds are >$5k, lower than the $10k Part I figure) | Angeline | Determines what Angeline tracks per transfer |
| 8 | **Resolve the officer-slate discrepancy** — bylaws draft has Angeline = Treasurer with Secretary = [CONFIRM]; the website and Cebu docs say "Angeline Sals, Secretary & CFO"; fifth officer unnamed | Maureen + board | Signatures on every legal doc depend on who holds which office |
| 9 | **Supply the Articles of Incorporation** (not in the repo; legal mission statement unknown) | Kyle | Bylaws and grant applications must match the articles |
| 10 | **Implement the FL disclosure statement on the site** — s. 496.411(3) wording incl. WWW.FDACS.GOV (draft at `docs/legal/donate-page-disclosure-snippet.md`) on donate/campaign/sponsor pages + Stripe receipts, after counsel confirms wording | Kyle (build) | Required Florida solicitation disclosure — currently absent from the live site |

## 🟠 Do before first corporate outreach (W4 target)

| # | Item | Owner |
|---|---|---|
| 11 | **Sponsorship tiers:** confirm tier names (Spark/Ignite/Blaze are placeholders), box count per tier, and inclusions — /sponsor page and deck slide 6 render "being finalized" until then | Maureen |
| 12 | **Event format:** confirm duration (~2 hours?) and logistics split ("organized end-to-end by SparkCreatives" is currently promised) — before the outreach wave cites /sponsor | Maureen + Mileah |
| 13 | **GIK valuation:** counsel + board adopt the gift-acceptance policy (draft with GIK valuation rules at `docs/legal/gift-acceptance-policy.md`) — before the first major goods receipt is booked | Angeline |
| 14 | **Beneficiary/volunteer story with written permission** — the case for support and deck have an empty slot reserved for it | Maureen / Mileah |
| 15 | **Real Spark Box photo** (contents visible) + a sample box for meetings | Mileah / Lucas |
| 16 | **Whistleblower policy:** name an outside-advisor reporting channel before adoption (all 5 officers are related to the leadership team) | Maureen |

## 🟡 Do when convenient

| # | Item | Owner |
|---|---|---|
| 17 | Confirm listings on YourCause, Bright Funds, Millie, POINT (the /match page marks them "listing not yet confirmed" until then) | Kyle |
| 18 | Consider recategorizing the Benevity listing from "Human Services – Multipurpose" to Youth Development or Arts Education for better corporate-giving discovery | Kyle |
| 19 | Decide whether to buy a Double the Donation subscription (employer-search widget for /match) — optional | Maureen / Angeline |
| 20 | W3 network-mapping session: Maureen + Mileah each list their top 20 (people, companies, churches, clubs) → seeds the major-gifts pipeline and identifies the **match-challenge donor candidate ($25–50k, the single most important ask of the fall)** | Maureen + Mileah |

## Already done ✅

- Benevity listing live — findable by EIN 33-4477854 (confirmed + independently verified 2026-07-05)
- Stripe live in production
- FDACS registered — small-charity exemption CH79169, expires 2027-06-10 (letter at public/docs/fdacs-compliance-letter.pdf) — **but see item 1 for the $50k trigger**
- Governance suite drafted, compliance-reviewed, awaiting counsel: 14 documents in docs/legal/
- Campaign infrastructure: /campaign, /donate campaign mode, /sponsor, /match, case for support, sponsor deck, Cebu kit templates, scorecard

*When an item clears, grep the repo for its `TODO: leadership confirm` marker
(or check the TODO index in the relevant doc) and update the copy it gates —
several documents get stronger wording the moment items 4, 6, 8, and 9 land.*
