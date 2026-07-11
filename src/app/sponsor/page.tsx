import type { Metadata } from "next";
import {
  PackageIcon,
  CameraIcon,
  ChartLineUpIcon,
  UsersThreeIcon,
  SealCheckIcon,
  EnvelopeSimpleIcon,
} from "@phosphor-icons/react/ssr";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section, SectionHeading } from "@/components/layout/SectionWrapper";
import { CTASection } from "@/components/content/CTASection";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/JsonLd";
import { campaign, formatUsd } from "@/content/campaign";
import { impactMetrics } from "@/content/metrics";
import { cta } from "@/content/ctas";
import { org } from "@/content/org";
import { pageMetadata } from "@/lib/seo";
import { webPageSchema, breadcrumbSchema } from "@/lib/schema";

const TITLE = "Sponsor a Packing Event";
const DESCRIPTION =
  "Bring your team together to pack Spark Boxes — a hands-on corporate sponsorship that puts supplies and creative tools into families' hands.";

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: "/sponsor",
});

/**
 * Sponsorship tiers — dollar levels set by the campaign plan. Per-tier box
 * counts and inclusions are being finalized by leadership.
 * TODO: leadership confirm — tier names, box count, and inclusions for each tier.
 */
const tiers = [
  { amountUsd: 10_000, name: "Spark" },
  { amountUsd: 15_000, name: "Ignite" },
  { amountUsd: 25_000, name: "Blaze" },
] as const;

/**
 * Offering description for the event experience. First pilot event is planned
 * for September 2026 — this copy describes the offer, not past events.
 * TODO: leadership confirm — event duration and logistics split before the
 * first corporate outreach wave cites this page.
 */
const eventSteps = [
  {
    icon: UsersThreeIcon,
    title: "Your team, together",
    body: "A hands-on packing event for your whole team — about two hours, organized end-to-end by SparkCreatives.",
  },
  {
    icon: PackageIcon,
    title: "Real boxes, packed by you",
    body: "Your sponsorship funds the Spark Boxes your team packs — school supplies and creative tools, assembled by your people.",
  },
  {
    icon: CameraIcon,
    title: "Photos and stories to share",
    body: "The event is photo-rich by design — content your team and your channels will actually want to post.",
  },
  {
    icon: ChartLineUpIcon,
    title: "An impact report back",
    body: "After your boxes reach the families we serve, you get a report on where they went and what they carried.",
  },
];

/** Verified figures for the credibility strip (metrics.ts is the only source). */
const trustMetricIds = ["spark-boxes", "families", "volunteers"] as const;

export default function SponsorPage() {
  const trustMetrics = impactMetrics.filter((m) =>
    (trustMetricIds as readonly string[]).includes(m.id),
  );
  const mailtoHref = `mailto:${org.email}?subject=${encodeURIComponent("Packing event sponsorship")}`;

  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            title: `${TITLE} | ${org.name}`,
            description: DESCRIPTION,
            path: "/sponsor",
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Sponsor", path: "/sponsor" },
          ]),
        ]}
      />

      <PageHeader
        eyebrow="Corporate Sponsorship"
        title="Your team packs the boxes. Families get the spark."
        lede={`A packing-event sponsorship turns your company's giving into something your team does with their own hands — and every box counts toward our ${campaign.goal.boxes.toLocaleString("en-US")}-box campaign goal.`}
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Sponsor", path: "/sponsor" },
        ]}
      >
        <div className="flex flex-wrap gap-3">
          <Button href={cta.sponsorInquiry.href}>{cta.sponsorInquiry.label}</Button>
          <Button href={mailtoHref} variant="outline">
            Email us directly
          </Button>
        </div>
      </PageHeader>

      <Section tone="paper">
        <SectionHeading
          eyebrow="The experience"
          title="What a packing event looks like"
          lede="Team-building and community impact in the same two hours — we handle setup, supplies, and follow-through; your team just shows up."
        />
        <ul className="mt-10 grid gap-5 sm:grid-cols-2">
          {eventSteps.map((s) => {
            const Icon = s.icon;
            return (
              <li key={s.title} className="rounded-lg border border-border bg-surface p-6">
                <Icon className="h-7 w-7 text-accent" weight="duotone" aria-hidden="true" />
                <h3 className="mt-4 font-display text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-ink-soft">{s.body}</p>
              </li>
            );
          })}
        </ul>
        {/* Content slot: September pilot event proof (photos + metrics) goes here
            once the first corporate packing event has happened. Do not fill with
            stock imagery or invented testimonials. */}
      </Section>

      <Section tone="muted">
        <SectionHeading
          eyebrow="Sponsorship levels"
          title="Three ways to size your event"
          lede="Every level includes the packing event, photography, and an impact report. Detailed inclusions are being finalized with our leadership team."
        />
        <ul className="mt-10 grid gap-5 sm:grid-cols-3">
          {tiers.map((t) => (
            <li key={t.amountUsd} className="flex flex-col rounded-lg border border-border bg-surface p-6">
              <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-primary">{t.name}</h3>
              <p className="mt-2 font-display text-4xl font-semibold text-ink">
                {formatUsd(t.amountUsd)}
              </p>
              <p className="mt-4 flex-1 rounded-md border border-dashed border-border bg-paper p-3 text-sm text-ink-faint">
                Box count and full inclusions for this level are being finalized — ask us and
                we&apos;ll shape it around your team.
              </p>
              <div className="mt-5">
                <Button href={cta.sponsorInquiry.href} variant="outline">
                  Ask about {t.name}
                </Button>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-sm text-ink-faint">
          Budgets and team sizes vary — if none of these levels fits, talk to us and we&apos;ll
          find the right shape together.
        </p>
      </Section>

      <Section tone="paper">
        <SectionHeading
          eyebrow="Why SparkCreatives"
          title="A partner you can verify"
          lede="We publish only leadership-confirmed figures — here's our record so far."
        />
        <ul className="mt-10 grid gap-5 sm:grid-cols-3">
          {trustMetrics.map((m) => (
            <li key={m.id} className="rounded-lg border border-border bg-surface p-6">
              <p className="font-display text-4xl font-semibold text-primary">{m.value}</p>
              <p className="mt-1 font-semibold text-ink">{m.label}</p>
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-col items-start gap-4 rounded-lg border border-border bg-surface-2 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-4">
            <SealCheckIcon className="mt-0.5 h-8 w-8 shrink-0 text-accent" weight="duotone" aria-hidden="true" />
            <p className="max-w-2xl text-sm text-ink-soft">
              <strong className="text-ink">{org.name}</strong> is a {org.legalStatus} (EIN{" "}
              {org.ein}) and holds the 2026 Platinum Transparency Seal, Candid&apos;s highest
              recognition level.
            </p>
          </div>
          <Button href={org.candidProfileUrl} target="_blank" rel="noopener noreferrer" variant="outline">
            View our Candid profile
          </Button>
        </div>
      </Section>

      <Section tone="surface">
        <div className="flex flex-col items-start gap-4 rounded-lg border border-border bg-surface-2 p-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-4">
            <EnvelopeSimpleIcon className="mt-0.5 h-8 w-8 shrink-0 text-primary" weight="duotone" aria-hidden="true" />
            <div>
              <h2 className="font-display text-xl font-semibold">Twenty minutes is all it takes</h2>
              <p className="mt-1 max-w-2xl text-ink-soft">
                Tell us your team size and timeframe, and we&apos;ll come back with a concrete
                event plan. Reach us through the form or directly at {org.email}.
              </p>
            </div>
          </div>
          <Button href={cta.sponsorInquiry.href}>{cta.sponsorInquiry.label}</Button>
        </div>
      </Section>

      <CTASection
        title="Your team can pack the next thousand"
        body={`We're packing ${campaign.goal.boxes.toLocaleString("en-US")} Spark Boxes by December 31 — your team can pack some of them.`}
        primary={cta.sponsorInquiry}
        secondary={cta.donate}
      />
    </>
  );
}
