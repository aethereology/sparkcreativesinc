"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const outcomes = [
  "a Spark Box.",
  "a first try.",
  "a new skill.",
  "a finished project.",
  "a chance to lead.",
  "a next step.",
];

/**
 * A production version of the scroll-linked word sequence used in the homepage
 * reference. The animation is deliberately scoped to this section so it never
 * captures lists in the header, carousels, or footer.
 */
export function SparkScrollIntro() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    gsap.registerPlugin(ScrollTrigger);

    const items = gsap.utils.toArray<HTMLElement>("[data-spark-item]", section);
    const activeLayers = gsap.utils.toArray<HTMLElement>("[data-spark-active]", section);

    if (items.length < 2 || activeLayers.length !== items.length) return;

    const media = gsap.matchMedia();

    media.add(
      {
        reduceMotion: "(prefers-reduced-motion: reduce)",
        motionAllowed: "(prefers-reduced-motion: no-preference)",
      },
      (context) => {
        const reduceMotion = Boolean(context.conditions?.reduceMotion);

        if (reduceMotion) {
          gsap.set(activeLayers, { opacity: 0 });
          gsap.set(section, { "--spark-chroma": 0 });
          return;
        }

        gsap.set(activeLayers, {
          opacity: (index) => (index === 0 ? 1 : 0),
        });

        const crossfade = gsap
          .timeline()
          .to(activeLayers.slice(1), {
            opacity: 1,
            duration: 0.5,
            stagger: 0.5,
            ease: "none",
          })
          .to(
            activeLayers.slice(0, -1),
            {
              opacity: 0,
              duration: 0.5,
              stagger: 0.5,
              ease: "none",
            },
            0,
          );

        ScrollTrigger.create({
          trigger: items[0],
          endTrigger: items.at(-1),
          start: "center 55%",
          end: "center 55%",
          animation: crossfade,
          scrub: 0.25,
          invalidateOnRefresh: true,
        });

        gsap.fromTo(
          section,
          { "--spark-hue": 35 },
          {
            "--spark-hue": 195,
            ease: "none",
            scrollTrigger: {
              trigger: items[0],
              endTrigger: items.at(-1),
              start: "center 55%",
              end: "center 55%",
              scrub: 0.25,
              invalidateOnRefresh: true,
            },
          },
        );

        gsap.fromTo(
          section,
          { "--spark-chroma": 0 },
          {
            "--spark-chroma": 0.17,
            ease: "none",
            scrollTrigger: {
              trigger: items[0],
              start: "center 68%",
              end: "center 55%",
              scrub: 0.25,
              invalidateOnRefresh: true,
            },
          },
        );

        gsap.fromTo(
          section,
          { "--spark-chroma": 0.17 },
          {
            "--spark-chroma": 0,
            ease: "none",
            immediateRender: false,
            scrollTrigger: {
              trigger: items.at(-1),
              start: "center 55%",
              end: "center 42%",
              scrub: 0.25,
              invalidateOnRefresh: true,
            },
          },
        );

        const refreshFrame = window.requestAnimationFrame(() => ScrollTrigger.refresh());
        return () => window.cancelAnimationFrame(refreshFrame);
      },
    );

    return () => media.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="donation-journey"
      aria-labelledby="donation-journey-title"
      className="spark-scroll-intro relative isolate border-y border-border/70 px-5 sm:px-6"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_18%_35%,color-mix(in_srgb,var(--color-primary)_9%,transparent),transparent_28%),radial-gradient(circle_at_82%_62%,color-mix(in_srgb,var(--color-accent)_9%,transparent),transparent_30%)]"
      />

      <div className="mx-auto grid w-full max-w-6xl grid-cols-[0.9fr_1.1fr] gap-x-3 sm:grid-cols-[0.85fr_1.15fr] sm:gap-x-8 lg:grid-cols-[0.82fr_1.18fr] lg:gap-x-16">
        <div className="sticky top-20 flex h-[calc(100svh-5rem)] self-start items-center py-0">
          <div className="max-w-xl">
            <p className="mb-2 text-[0.6rem] font-semibold uppercase tracking-[0.12em] text-primary sm:mb-3 sm:text-xs sm:tracking-[0.14em] lg:mb-4 lg:text-sm">
              Follow the handoff
            </p>
            <h2
              id="donation-journey-title"
              className="text-balance text-[clamp(1.75rem,7.1vw,3rem)] font-semibold leading-[1.02] lg:text-6xl"
            >
              A donation can become
            </h2>
            <p className="mt-3 max-w-md text-[0.72rem] leading-[1.5] text-ink-soft sm:mt-4 sm:text-sm lg:mt-5 lg:text-lg lg:leading-relaxed">
              One useful gift can keep moving—through supplies, learning, projects, and what comes
              next.
            </p>
          </div>
        </div>

        <ol className="m-0 list-none py-[35svh]">
          {outcomes.map((outcome) => (
            <li
              key={outcome}
              data-spark-item
              className="spark-scroll-item flex min-h-[30svh] items-center py-3 sm:py-5 lg:py-6"
            >
              <span className="spark-scroll-word text-[clamp(1.7rem,7.6vw,3.4rem)] font-semibold leading-[0.92] tracking-[-0.035em] lg:text-[clamp(4rem,8.5vw,6.8rem)]">
                <span className="spark-scroll-word-base">{outcome}</span>
                <span aria-hidden="true" data-spark-active className="spark-scroll-word-active">
                  {outcome}
                </span>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
