> **DRAFT — for review by Florida nonprofit counsel before adoption. Bracketed items require completion.**

# Website Disclosure Snippets — Florida Registration CH79169

Ready-to-implement copy carrying the disclosure required by s. 496.411, Florida Statutes. The statement must appear **in capital letters, with the registration number**, on every solicitation and every written confirmation, receipt, or reminder of a contribution. Do not reword, abbreviate, or change the case of the statutory statement.

---

## 1. Footer Block — Donate Page and Campaign Pages

Place at the bottom of the page, above or within the site footer, visible without interaction (not behind a link, accordion, or modal):

```
SparkCreatives Inc is a 501(c)(3) public charity, EIN 33-4477854.
6120 Caladesi Ct, Jacksonville, FL 32258 · ignite@sparkcreativesinc.org
Florida Registration No. CH79169.

A COPY OF THE OFFICIAL REGISTRATION AND FINANCIAL INFORMATION MAY BE
OBTAINED FROM THE DIVISION OF CONSUMER SERVICES BY CALLING TOLL-FREE
(800-435-7352) WITHIN THE STATE OR VIA THE INTERNET AT WWW.FDACS.GOV.
REGISTRATION DOES NOT IMPLY ENDORSEMENT, APPROVAL, OR RECOMMENDATION BY
THE STATE.
```

[COUNSEL — confirm exact current statutory wording of s. 496.411(3) including website reference before publication.]

## 2. One-Line Version — Email Footers

For donation confirmation emails, receipts, appeal emails, and the year-end series. The statutory sentence must remain complete, in capital letters, with the registration number — it may be set in smaller footer type but may not be shortened:

```
SparkCreatives Inc · EIN 33-4477854 · Florida Registration No. CH79169. A COPY OF THE OFFICIAL REGISTRATION AND FINANCIAL INFORMATION MAY BE OBTAINED FROM THE DIVISION OF CONSUMER SERVICES BY CALLING TOLL-FREE (800-435-7352) WITHIN THE STATE OR VIA THE INTERNET AT WWW.FDACS.GOV. REGISTRATION DOES NOT IMPLY ENDORSEMENT, APPROVAL, OR RECOMMENDATION BY THE STATE.
```

## 3. Note to Engineering — Required Placements

The disclosure block (Section 1) or one-line version (Section 2) must appear on:

1. **/donate** — the donate page footer (Section 1 block).
2. **/campaign** — the 5,000 Boxes Campaign hub, and any campaign sub-pages that ask for money (Section 1 block).
3. **/sponsor** — corporate packing-event sponsorship page (Section 1 block).
4. **Stripe receipt emails** — add the Section 2 line to the Stripe email receipt template (Stripe Dashboard → Settings → Emails / custom receipt text), and to any custom confirmation emails our app sends after a successful donation.
5. **Any future page or email that asks for money** — match-challenge pages, GivingTuesday pages, year-end email series, printed materials generated from the site. Add this to the page-launch checklist.

Implementation guidance:

- Render the statutory sentence exactly as written above — capital letters, full text, with "Florida Registration No. CH79169" adjacent to it. The capital letters must exist in the source text itself, not be produced by CSS `text-transform` — plain-text email parts, copy-paste, and print output must all carry the capitalized text.
- Keep it in the server-rendered HTML (not injected client-side only) so it appears in print, no-JS, and crawler contexts.
- Suggested treatment: small, high-contrast footer text; must remain legible and meet accessibility contrast standards in both light and dark themes.
- Consider a single shared component (e.g., `<FloridaDisclosure />`) so the text is maintained in one place; update the registration number there upon any FDACS status change (see `fdacs-compliance-memo.md` — the full s. 496.405 registration is due within 30 days of total revenue during the current fiscal year crossing $50,000, and in any event before the first payroll date in October 2026, whichever comes first).
