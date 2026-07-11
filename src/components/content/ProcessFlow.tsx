import Image from "next/image";
import type { ComponentType } from "react";
import type { IconProps } from "@phosphor-icons/react";
import {
  GraduationCapIcon,
  PackageIcon,
  StackIcon,
  TrendUpIcon,
  TruckIcon,
} from "@phosphor-icons/react/ssr";

type ProcessStep = {
  icon: ComponentType<IconProps>;
  title: string;
  body: string;
  image: string;
  imageAlt: string;
};

const STEPS: ProcessStep[] = [
  {
    icon: StackIcon,
    title: "Collect",
    body: "Donors and partners share useful goods, creative materials, and funds.",
    image: "/images/how-it-works/collect-dropoff-v2.webp",
    imageAlt:
      "People dropping off boxes, bags, books, art supplies, and other donated goods.",
  },
  {
    icon: PackageIcon,
    title: "Pack",
    body: "Volunteers sort each donation and pack supplies into thoughtful Spark Boxes.",
    image: "/images/how-it-works/pack-volunteers-v2.webp",
    imageAlt:
      "Volunteers sorting school supplies and packing them into boxes at a worktable.",
  },
  {
    icon: TruckIcon,
    title: "Deliver",
    body: "Boxes reach families, students, and trusted community partners.",
    image: "/images/how-it-works/deliver-editorial.webp",
    imageAlt: "Two people passing a kraft-paper supply box at a welcoming doorway.",
  },
  {
    icon: GraduationCapIcon,
    title: "Host",
    body: "Spark Labs turn those materials into curious, hands-on learning.",
    image: "/images/how-it-works/host-classroom-v2.webp",
    imageAlt:
      "A teacher demonstrating a recycled-material project to students in a creative class.",
  },
  {
    icon: TrendUpIcon,
    title: "Grow",
    body: "Spark Studio adds mentorship, leadership, and pathways to build what comes next.",
    image: "/images/how-it-works/grow-confident-v2.webp",
    imageAlt:
      "A confident emerging creative holding a finished ceramic piece in their studio.",
  },
];

/**
 * An all-visible process timeline using illustrative editorial scenes rather
 * than photos presented as actual SparkCreatives participants.
 */
export function ProcessFlow() {
  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="absolute left-[8%] right-[8%] top-[1.45rem] hidden h-px bg-gradient-to-r from-primary/20 via-accent/50 to-primary/20 lg:block"
      />

      <ol className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
        {STEPS.map((step, index) => {
          const Icon = step.icon;

          return (
            <li key={step.title} className="group relative flex min-w-0 flex-col">
              <div className="relative z-10 mb-4 flex items-center gap-3">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-primary/25 bg-paper font-display text-sm font-semibold text-primary shadow-[0_8px_24px_rgba(194,65,12,0.10)]">
                  {index + 1}
                </span>
              </div>

              <article className="flex h-full flex-col overflow-hidden rounded-[1.6rem] border border-border/90 bg-surface/70 shadow-[0_16px_45px_rgba(70,48,29,0.08)] backdrop-blur-sm transition-[transform,box-shadow,border-color] duration-500 ease-out group-hover:-translate-y-1.5 group-hover:border-primary/25 group-hover:shadow-[0_24px_60px_rgba(70,48,29,0.14)]">
                <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[5/4] lg:aspect-[4/5]">
                  <Image
                    src={step.image}
                    alt={step.imageAlt}
                    fill
                    sizes="(max-width: 639px) calc(100vw - 40px), (max-width: 1023px) 46vw, 220px"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-paper/5" />
                  <span className="absolute bottom-4 left-4 flex size-10 items-center justify-center rounded-full border border-white/20 bg-ink/70 text-white shadow-lg backdrop-blur-md">
                    <Icon className="size-5" weight="duotone" aria-hidden="true" />
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5 lg:p-4 xl:p-5">
                  <h3 className="font-display text-2xl font-semibold text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{step.body}</p>
                </div>
              </article>
            </li>
          );
        })}
      </ol>

      <p className="mx-auto mt-8 max-w-2xl text-center text-sm leading-relaxed text-ink-faint">
        One resource can travel through several programs—moving from useful surplus to access,
        learning, and long-term creative growth.
      </p>
    </div>
  );
}
