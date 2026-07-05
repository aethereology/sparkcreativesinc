import type { Metadata } from "next";
import {
  HandHeartIcon,
  MagnifyingGlassIcon,
  PaperPlaneTiltIcon,
  SealWarningIcon,
  ClockCounterClockwiseIcon,
} from "@phosphor-icons/react/ssr";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section, SectionHeading } from "@/components/layout/SectionWrapper";
import { CTASection } from "@/components/content/CTASection";
import { JsonLd } from "@/components/JsonLd";
import { cta } from "@/content/ctas";
import { org } from "@/content/org";
import { pageMetadata } from "@/lib/seo";
import { webPageSchema, breadcrumbSchema } from "@/lib/schema";

const TITLE = "Employer Matching";
const DESCRIPTION = `Many employers match donations and volunteer hours. Find ${org.name} in your company's giving portal by EIN ${org.ein} — your gift may be doubled.`;

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: "/match",
});

const steps = [
  {
    icon: HandHeartIcon,
    title: "1 · Give",
    body: "Make your donation — online at our donate page, or however you already gave.",
  },
  {
    icon: MagnifyingGlassIcon,
    title: "2 · Search your portal",
    body: "Open your company's giving or matching portal and search for us by EIN — not by name.",
  },
  {
    icon: PaperPlaneTiltIcon,
    title: "3 · Submit the match",
    body: "File the match request with your donation date and amount. Your employer does the rest.",
  },
];

/**
 * Platforms where corporate giving portals commonly run. Benevity listing
 * confirmed live 2026-07-05 (findable by EIN). Direct listing URLs for the
 * others: TODO: leadership confirm — verify each platform's listing before
 * linking to it directly.
 */
const platforms = [
  { name: "Benevity", status: "Listed — search by EIN" },
  { name: "YourCause", status: "Search by EIN — listing not yet confirmed" },
  { name: "Bright Funds", status: "Search by EIN — listing not yet confirmed" },
  { name: "Millie", status: "Search by EIN — listing not yet confirmed" },
  { name: "POINT", status: "Search by EIN — listing not yet confirmed" },
];

export default function MatchPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            title: `${TITLE} | ${org.name}`,
            description: DESCRIPTION,
            path: "/match",
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Employer Matching", path: "/match" },
          ]),
        ]}
      />

      <PageHeader
        eyebrow="Employer Matching"
        title="Your employer may double your gift"
        lede="Many companies match employee donations — some match volunteer hours too. It takes about five minutes, and it costs you nothing."
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Employer Matching", path: "/match" },
        ]}
      />

      {/* Identity block — deliberately first and unmissable (name collisions).
          The `!` (Tailwind v4 important) is load-bearing: Section's own py-16/
          lg:py-24 would otherwise win — cn() is a plain joiner, not tailwind-merge. */}
      <Section tone="paper" className="pt-10! sm:pt-12!">
        <div className="rounded-lg border-2 border-primary/40 bg-surface p-6 sm:p-8">
          <div className="flex items-start gap-4">
            <SealWarningIcon className="mt-0.5 h-8 w-8 shrink-0 text-primary" weight="duotone" aria-hidden="true" />
            <div>
              <h2 className="font-display text-xl font-semibold">
                Search by EIN, not by name
              </h2>
              <dl className="mt-4 grid gap-x-10 gap-y-2 text-sm sm:grid-cols-3">
                <div>
                  <dt className="font-semibold uppercase tracking-wide text-ink-faint">EIN</dt>
                  <dd className="mt-0.5 font-display text-lg font-semibold text-primary">{org.ein}</dd>
                </div>
                <div>
                  <dt className="font-semibold uppercase tracking-wide text-ink-faint">Legal name</dt>
                  <dd className="mt-0.5 font-semibold text-ink">{org.name}</dd>
                </div>
                <div>
                  <dt className="font-semibold uppercase tracking-wide text-ink-faint">Location</dt>
                  <dd className="mt-0.5 font-semibold text-ink">
                    {org.address.city}, {org.address.region}
                  </dd>
                </div>
              </dl>
              <p className="mt-4 max-w-3xl text-sm text-ink-soft">
                Several unrelated organizations have names similar to ours. To make sure your
                match reaches us, search your portal for our EIN and verify the details above.
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="muted">
        <SectionHeading
          eyebrow="How it works"
          title="Three steps to a matched gift"
        />
        <ul className="mt-10 grid gap-5 sm:grid-cols-3">
          {steps.map((s) => {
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

        {/* Double the Donation employer-search widget mounts here IF leadership
            purchases a subscription (gate on NEXT_PUBLIC_DOUBLEDONATION_KEY and
            build the real embed then — never render a placeholder widget). */}
        <p className="mt-8 max-w-3xl text-sm text-ink-faint">
          Not sure whether your employer matches? Ask your HR team or search your company
          intranet for &ldquo;matching gifts&rdquo; — most programs take five minutes to use.
        </p>
      </Section>

      <Section tone="paper">
        <SectionHeading
          eyebrow="Where to look"
          title="Common giving platforms"
          lede="Company portals usually run on one of these. Whichever yours uses, search by EIN and verify the details above before submitting."
        />
        <div className="mt-8 overflow-x-auto rounded-lg border border-border bg-surface">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">
              Corporate giving platforms and how to find SparkCreatives on each
            </caption>
            <thead>
              <tr className="border-b border-border bg-muted text-xs uppercase tracking-wide text-ink-faint">
                <th scope="col" className="px-5 py-3 font-semibold">Platform</th>
                <th scope="col" className="px-5 py-3 font-semibold">What to do</th>
              </tr>
            </thead>
            <tbody>
              {platforms.map((p) => (
                <tr key={p.name} className="border-b border-border last:border-b-0">
                  <td className="px-5 py-3 font-semibold text-ink">{p.name}</td>
                  <td className="px-5 py-3 text-ink-soft">{p.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-8 flex items-start gap-4 rounded-lg border border-border bg-surface-2 p-6">
          <ClockCounterClockwiseIcon className="mt-0.5 h-7 w-7 shrink-0 text-accent" weight="duotone" aria-hidden="true" />
          <p className="max-w-3xl text-ink-soft">
            <strong className="text-ink">Volunteers:</strong> many of the same portals grant
            dollars for volunteer hours — if you sort, pack, or run programs with us, log your
            hours with your employer too.
          </p>
        </div>
      </Section>

      <CTASection
        title="Give once. It could count twice."
        body="Make your gift, then take five minutes in your company portal — same donation, potentially double the boxes."
        primary={cta.donate}
        secondary={cta.volunteer}
      />
    </>
  );
}
