import type { Metadata } from "next";
import { Hero } from "@/components/content/Hero";
import { SparkScrollIntro } from "@/components/content/SparkScrollIntro";
import { ProcessFlow } from "@/components/content/ProcessFlow";
import { ProgramHoverExpand } from "@/components/content/ProgramHoverExpand";
import { ProgramCircuit } from "@/components/content/ProgramCircuit";
import { ImpactCarousel } from "@/components/content/ImpactCarousel";
import { GetInvolvedCarousel } from "@/components/content/GetInvolvedCarousel";
import { CTASection } from "@/components/content/CTASection";
import { Section, SectionHeading } from "@/components/layout/SectionWrapper";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/JsonLd";
import { impactMetrics, hasUnconfirmedMetrics } from "@/content/metrics";
import { cta } from "@/content/ctas";
import { pageMetadata } from "@/lib/seo";
import { webPageSchema, programListSchema } from "@/lib/schema";

export const metadata: Metadata = pageMetadata({
  title: "SparkCreatives Inc — Turning Surplus Into Opportunity",
  description:
    "Transforming donated goods and creative materials into programs that support people and communities.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            title: "SparkCreatives Inc — Turning Surplus Into Opportunity",
            description:
              "Transforming donated goods and creative materials into programs that support people and communities.",
            path: "/",
          }),
          programListSchema(),
        ]}
      />

      <Hero />

      <SparkScrollIntro />

      <Section tone="paper" id="how-it-works" className="lg:py-28">
        <SectionHeading
          eyebrow="How it moves"
          title={
            <>
              One handoff opens <span className="italic text-primary">the next.</span>
            </>
          }
          lede="Donated materials move through a volunteer-powered chain—from collection and packing to delivery, hands-on learning, and continued support."
          className="max-w-3xl [&_h2]:text-4xl sm:[&_h2]:text-5xl"
        />
        <div className="mt-14">
          <ProcessFlow />
        </div>
      </Section>

      <Section tone="muted" className="border-y border-border/60 lg:py-28">
        <div className="grid items-end gap-7 lg:grid-cols-[1fr_auto]">
          <SectionHeading
            eyebrow="The programs"
            title="One system. Four jobs."
            lede="Spark Supply Network gathers. Spark Boxes equip. Spark Labs teach. Spark Studio supports what comes next."
            className="max-w-3xl [&_h2]:text-4xl sm:[&_h2]:text-5xl"
          />
          <Button href="/programs" variant="outline" className="w-fit rounded-full bg-surface/50">
            Meet the four programs
          </Button>
        </div>
        <div className="mt-12">
          <ProgramHoverExpand />
        </div>
      </Section>

      <Section tone="paper" className="lg:py-28">
        <SectionHeading
          align="center"
          eyebrow="The ecosystem"
          title={
            <>
              Each program makes <span className="italic text-accent">the next one possible.</span>
            </>
          }
          lede="Materials enter through the Supply Network, reach people through Spark Boxes, become learning in Spark Labs, and grow into projects and leadership in Spark Studio."
          className="max-w-3xl [&_h2]:text-4xl sm:[&_h2]:text-5xl"
        />
        <div className="mx-auto mt-12 max-w-5xl rounded-[2rem] border border-border/80 bg-surface/45 px-3 py-8 shadow-[0_24px_70px_rgba(70,48,29,0.07)] backdrop-blur-sm sm:px-8">
          <ProgramCircuit />
        </div>
      </Section>

      <Section tone="surface" className="border-y border-border/60 lg:py-28">
        <SectionHeading
          eyebrow="Impact to date"
          title={
            <>
              Count what <span className="italic text-primary">moved.</span>
            </>
          }
          lede="Boxes packed. Families supported. Volunteers involved. Useful material kept out of landfills. Every figure below is leadership-confirmed."
          className="max-w-3xl [&_h2]:text-4xl sm:[&_h2]:text-5xl"
        />
        <div className="mt-10">
          <ImpactCarousel metrics={impactMetrics} />
        </div>
        {hasUnconfirmedMetrics ? (
          <p className="mt-6 text-sm text-ink-faint">
            Figures reflect our current site and are being re-verified.
          </p>
        ) : null}
        <div className="mt-8">
          <Button href="/impact" variant="outline">
            See the full impact report
          </Button>
        </div>
      </Section>

      <Section tone="paper" className="lg:py-28">
        <SectionHeading
          align="center"
          eyebrow="Your part"
          title={
            <>
              Bring what <span className="italic text-accent">you can.</span>
            </>
          }
          lede="Fund a box. Share useful goods. Sort, pack, teach, or mentor. Partner through your school, business, or community."
          className="max-w-3xl [&_h2]:text-4xl sm:[&_h2]:text-5xl"
        />
        <div className="mt-10">
          <GetInvolvedCarousel />
        </div>
      </Section>

      <CTASection
        title="Start with one Spark Box."
        body="One sponsored box puts useful supplies and creative tools directly into people’s hands. It can be a first step toward learning, mentorship, or a project of their own."
        primary={cta.sponsorBox}
        secondary={cta.donate}
      />
    </>
  );
}
