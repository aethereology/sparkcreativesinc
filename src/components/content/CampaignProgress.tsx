import { campaign, formatUsd, pct } from "@/content/campaign";

/**
 * Campaign progress bars — boxes (primary), cash, and gifts-in-kind.
 * Server-rendered from src/content/campaign.ts; no hardcoded numbers here.
 */

function ProgressBar({
  label,
  valueText,
  goalText,
  percent,
  emphasis = false,
}: {
  label: string;
  valueText: string;
  goalText: string;
  percent: number;
  emphasis?: boolean;
}) {
  const rounded = Math.round(percent);
  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <p className={emphasis ? "font-semibold text-ink" : "font-medium text-ink"}>{label}</p>
        <p className="text-sm text-ink-soft">
          <span className={`font-display font-semibold text-ink ${emphasis ? "text-2xl" : "text-lg"}`}>
            {valueText}
          </span>{" "}
          of {goalText}
        </p>
      </div>
      <div
        role="progressbar"
        aria-label={label}
        aria-valuenow={rounded}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuetext={`${valueText} of ${goalText}`}
        className={`mt-2 overflow-hidden rounded-full bg-muted ${emphasis ? "h-4" : "h-2.5"}`}
      >
        <div
          className={`h-full rounded-full ${emphasis ? "bg-primary" : "bg-accent"}`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}

export function CampaignProgress() {
  const { goal, progress } = campaign;
  const updated = new Date(`${progress.lastUpdated}T00:00:00`).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="rounded-lg border border-border bg-surface p-6 sm:p-8">
      <div className="flex flex-col gap-7">
        <ProgressBar
          label="Spark Boxes packed"
          valueText={progress.boxesPacked.toLocaleString("en-US")}
          goalText={`${goal.boxes.toLocaleString("en-US")} boxes`}
          percent={pct(progress.boxesPacked, goal.boxes)}
          emphasis
        />
        <div className="grid gap-7 sm:grid-cols-2">
          <ProgressBar
            label="Donations raised"
            valueText={formatUsd(progress.cashRaisedUsd)}
            goalText={formatUsd(goal.cashUsd)}
            percent={pct(progress.cashRaisedUsd, goal.cashUsd)}
          />
          <ProgressBar
            label="Donated goods received"
            valueText={formatUsd(progress.gikBookedUsd)}
            goalText={`${formatUsd(goal.gikUsd)} in value`}
            percent={pct(progress.gikBookedUsd, goal.gikUsd)}
          />
        </div>
      </div>
      <p className="mt-6 text-xs text-ink-faint">
        Figures confirmed by leadership before publication · updated {updated}. Donations and
        donated goods are two different ways to give — both count toward the campaign.
      </p>
    </div>
  );
}
