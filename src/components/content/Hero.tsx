import {
  ArrowRightIcon,
  RecycleIcon,
  ShieldCheckIcon,
  SparkleIcon,
} from "@phosphor-icons/react/ssr";
import { Button } from "@/components/ui/Button";
import { SparkMark } from "@/components/brand/Logo";
import { Globe } from "@/components/ui/globe";
import { cta } from "@/content/ctas";

export function Hero() {
  return (
    <section className="relative overflow-hidden pb-8 pt-10 sm:pb-12 sm:pt-14 lg:pb-16 lg:pt-20">
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-6 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10">
        <div className="reveal relative z-10">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-surface/65 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-ink-soft shadow-sm backdrop-blur">
            <SparkMark className="h-4 w-4" />
            Creative nonprofit · Jacksonville
          </p>
          <h1 className="max-w-3xl text-balance text-[3.25rem] font-semibold leading-[0.96] tracking-[-0.035em] sm:text-7xl lg:text-[5.35rem]">
            Useful things have{" "}
            <span className="relative block italic text-primary sm:inline-block">
              more to give.
              <span
                aria-hidden="true"
                className="absolute -bottom-1 left-1 right-0 h-2 -rotate-1 rounded-full bg-primary/12"
              />
            </span>
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-ink-soft sm:text-xl">
            SparkCreatives collects donated goods and creative materials, then puts them back to
            work through Spark Boxes, hands-on workshops, and mentorship for young people,
            families, and emerging creatives.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button href={cta.sponsorBox.href} size="lg" className="w-full rounded-full px-8 sm:w-auto">
              {cta.sponsorBox.label}
              <ArrowRightIcon className="h-5 w-5" weight="bold" aria-hidden="true" />
            </Button>
            <Button
              href="#donation-journey"
              size="lg"
              variant="outline"
              className="w-full rounded-full bg-surface/50 px-8 backdrop-blur sm:w-auto"
            >
              Follow a donation
            </Button>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-ink-faint">
            <li className="inline-flex items-center gap-2">
              <ShieldCheckIcon className="h-4 w-4 text-accent" weight="duotone" aria-hidden="true" />
              Verified 501(c)(3)
            </li>
            <li className="inline-flex items-center gap-2">
              <RecycleIcon className="h-4 w-4 text-accent" weight="duotone" aria-hidden="true" />
              Reuse-powered
            </li>
            <li className="inline-flex items-center gap-2">
              <SparkleIcon className="h-4 w-4 text-primary" weight="duotone" aria-hidden="true" />
              Hands-on programs
            </li>
          </ul>
        </div>

        <div
          className="reveal relative mx-auto aspect-square w-full max-w-md"
          style={{ animationDelay: "120ms" }}
          aria-hidden="true"
        >
          <Globe />
        </div>
      </div>

    </section>
  );
}
