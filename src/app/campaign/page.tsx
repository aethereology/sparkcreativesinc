import type { Metadata } from "next";
import {
  PackageIcon,
  HandHeartIcon,
  BuildingsIcon,
  ArrowsLeftRightIcon,
  FlagCheckeredIcon,
  ShieldCheckIcon,
} from "@phosphor-icons/react/ssr";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section, SectionHeading } from "@/components/layout/SectionWrapper";
import { CampaignProgress } from "@/components/content/CampaignProgress";
import { CampaignMatchBanner } from "@/components/content/CampaignMatchBanner";
import { CTASection } from "@/components/content/CTASection";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/JsonLd";
import { campaign, formatUsd, campaignGoalTotalUsd } from "@/content/campaign";
import { designationDefaults } from "@/content/donation";
import { cta } from "@/content/ctas";
import { org } from "@/content/org";
import { pageMetadata } from "@/lib/seo";
import { webPageSchema, breadcrumbSchema } from "@/lib/schema";

const TITLE = "The 5,000 Boxes Campaign";
const DESCRIPTION =
  "Help SparkCreatives pack 5,000 Spark Boxes by December 31, 2026 — supplies and creative tools for families, powered by donations and donated goods.";

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: "/campaign",
});

/** Suggested Spark Box sponsorship level — single-sourced from donation.ts. */
const boxSponsorUsd = formatUsd(designationDefaults["spark-boxes"]);

const waysToGive = [
  {
    icon: HandHeartIcon,
    title: "Give funds",
    body: `Suggested ${boxSponsorUsd} sponsors one complete Spark Box — supplies and creative tools in someone's hands.`,
    action: cta.campaignGift,
  },
  {
    icon: BuildingsIcon,
    title: "Sponsor a packing event",
    body: "Your team packs Spark Boxes together — hands-on, photo-rich, and every box goes to a family we serve.",
    action: cta.sponsorEvent,
  },
  {
    icon: ArrowsLeftRightIcon,
    title: "Donate goods",
    body: "Surplus school, art, and craft supplies become box contents. You'll receive a donation acknowledgment, and goods count toward the campaign at fair market value.",
    action: cta.donateGoodsOrMaterials,
  },
] as const;

export default function CampaignPage() {
  const deadline = new Date(`${campaign.goal.deadline}T00:00:00`).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            title: `${TITLE} | ${org.name}`,
            description: DESCRIPTION,
            path: "/campaign",
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Campaign", path: "/campaign" },
          ]),
        ]}
      />

      <CampaignMatchBanner />

      <PageHeader
        eyebrow="The 2026 Campaign"
        // "New Year's Eve" is deliberate copy for the 2026-12-31 deadline in
        // campaign.ts — if leadership moves the deadline, rewrite this headline.
        title={`${campaign.goal.boxes.toLocaleString("en-US")} Spark Boxes by New Year's Eve`}
        lede={`${org.thesis} This year we're putting that to the test: ${campaign.goal.boxes.toLocaleString("en-US")} boxes packed and ${formatUsd(campaignGoalTotalUsd)} in combined support — donations plus donated goods — by ${deadline}.`}
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Campaign", path: "/campaign" },
        ]}
      >
        <div className="flex flex-wrap gap-3">
          <Button href={cta.campaignGift.href}>{cta.campaignGift.label}</Button>
          <Button href={cta.sponsorEvent.href} variant="outline">
            {cta.sponsorEvent.label}
          </Button>
        </div>
      </PageHeader>

      <Section tone="paper">
        <SectionHeading
          eyebrow="Where we stand"
          title="Progress, in the open"
          lede="Real numbers, updated as leadership confirms them — the same discipline we apply to every figure we publish."
        />
        <div className="mt-10">
          <CampaignProgress />
        </div>
      </Section>

      <Section tone="muted">
        <SectionHeading
          eyebrow="Ways to give"
          title="Three ways into the campaign"
          lede="Funds, a team event, or the goods themselves — every path ends in a packed box."
        />
        <ul className="mt-10 grid gap-5 sm:grid-cols-3">
          {waysToGive.map((w) => {
            const Icon = w.icon;
            return (
              <li key={w.title} className="flex flex-col rounded-lg border border-border bg-surface p-6">
                <Icon className="h-7 w-7 text-accent" weight="duotone" aria-hidden="true" />
                <h3 className="mt-4 font-display text-xl font-semibold">{w.title}</h3>
                <p className="mt-2 flex-1 text-ink-soft">{w.body}</p>
                <div className="mt-5">
                  <Button href={w.action.href} variant="outline">
                    {w.action.label}
                  </Button>
                </div>
              </li>
            );
          })}
        </ul>
        <div className="mt-5 rounded-lg border border-border bg-surface p-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:gap-4">
            <PackageIcon className="h-7 w-7 shrink-0 text-accent" weight="duotone" aria-hidden="true" />
            <div>
              <h3 className="font-display text-xl font-semibold">Does your employer match donations?</h3>
              <p className="mt-2 max-w-3xl text-ink-soft">
                Many companies match employee gifts through workplace-giving portals. Search yours for{" "}
                <strong className="text-ink">{org.name}</strong>, EIN <strong className="text-ink">{org.ein}</strong>,
                Jacksonville FL — several organizations have similar names, so please verify the EIN before
                submitting a match request.
              </p>
              <div className="mt-4">
                <Button href="/match" variant="outline">
                  How employer matching works
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="paper">
        <SectionHeading
          eyebrow="Milestones"
          title="The road to the last box"
        />
        <ul className="mt-10 grid gap-5 sm:grid-cols-3">
          {campaign.milestones.map((m) => {
            const reached = Boolean(m.reachedAt);
            return (
              <li
                key={m.boxes}
                className={`rounded-lg border p-6 ${reached ? "border-border bg-surface" : "border-dashed border-border bg-paper"}`}
              >
                <div className="flex items-center justify-between gap-3">
                  <p className={`font-display text-4xl font-semibold ${reached ? "text-primary" : "text-accent"}`}>
                    {m.boxes.toLocaleString("en-US")}
                  </p>
                  {reached ? (
                    <FlagCheckeredIcon className="h-6 w-6 text-primary" weight="duotone" aria-hidden="true" />
                  ) : null}
                </div>
                <p className="mt-1 font-semibold text-ink">{m.label}</p>
                <p className="mt-2 text-xs uppercase tracking-wide text-ink-faint">
                  {reached ? "Reached" : "Ahead of us"}
                </p>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section tone="surface">
        <div className="flex flex-col items-start gap-4 rounded-lg border border-border bg-surface-2 p-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-4">
            <ShieldCheckIcon className="mt-0.5 h-8 w-8 shrink-0 text-accent" weight="duotone" aria-hidden="true" />
            <div>
              <h2 className="font-display text-xl font-semibold">A goal you can audit</h2>
              <p className="mt-1 max-w-2xl text-ink-soft">
                {org.name} is a {org.legalStatus} (EIN {org.ein}). Every campaign figure above is
                leadership-confirmed before publication — the targets are goals, and we&apos;ll show you exactly
                how far we&apos;ve come, all the way to the last box.
              </p>
            </div>
          </div>
          <Button href="/impact" variant="outline">
            See our impact record
          </Button>
        </div>
      </Section>

      <CTASection
        title="One box at a time, in public"
        body={`A suggested ${boxSponsorUsd} sponsors a Spark Box. Every box moves the counter. Help us reach ${campaign.goal.boxes.toLocaleString("en-US")} by ${deadline}.`}
        primary={cta.campaignGift}
        secondary={cta.donate}
      />
    </>
  );
}
