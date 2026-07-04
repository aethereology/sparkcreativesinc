/**
 * Campaign state — single source of truth for the 2026 "$1M / 5,000 boxes"
 * campaign (tasks/01-campaign-hub-page.md).
 *
 * MANUAL v1: leadership updates `progress` weekly, mirroring
 * docs/campaign/scorecard.md (one commit updates both — see
 * tasks/11-campaign-scorecard.md). Structured so a later API/Aethelo
 * integration can replace this module without touching page components.
 *
 * Honesty rule: `progress` values are real, leadership-confirmed figures only.
 * `goal` values are targets (leadership set 2026-07-03), always presented as
 * goals — never as results.
 */

export type CampaignGoal = {
  /** Spark Boxes packed target for the campaign. */
  boxes: number;
  /** Cash fundraising target in whole USD. */
  cashUsd: number;
  /** Gifts-in-kind target (fair market value) in whole USD. */
  gikUsd: number;
  /** Campaign end date, ISO. */
  deadline: string;
};

export type CampaignProgress = {
  /** Boxes packed to date — starts at the verified figure in metrics.ts. */
  boxesPacked: number;
  /** Campaign cash raised to date, whole USD. */
  cashRaisedUsd: number;
  /** Gifts-in-kind booked at fair market value to date, whole USD. */
  gikBookedUsd: number;
  /** ISO date these numbers were last confirmed by leadership. */
  lastUpdated: string;
};

export type CampaignMatch = {
  /** OFF until a matching-challenge donor is signed. Never claim a match early. */
  active: boolean;
  /** Public sponsor name, exactly as approved for publication. */
  sponsorName?: string;
  /** Total match pool in whole USD. */
  amountUsd?: number;
  /** ISO date the match ends. */
  endsAt?: string;
};

export type CampaignMilestone = {
  boxes: number;
  label: string;
  /** ISO date reached — set by leadership when the milestone is real. */
  reachedAt?: string;
};

export const campaign: {
  name: string;
  goal: CampaignGoal;
  progress: CampaignProgress;
  match: CampaignMatch;
  milestones: CampaignMilestone[];
} = {
  name: "5,000 Boxes",
  goal: {
    boxes: 5000,
    cashUsd: 300_000,
    gikUsd: 700_000,
    deadline: "2026-12-31",
  },
  progress: {
    // Seeded from the leadership-verified figure in src/content/metrics.ts
    // (84 Spark Boxes packed, confirmed 2026-06-08).
    boxesPacked: 84,
    cashRaisedUsd: 0,
    gikBookedUsd: 0,
    lastUpdated: "2026-07-03",
  },
  match: {
    active: false,
  },
  milestones: [
    { boxes: 1000, label: "First thousand" },
    { boxes: 3000, label: "Past halfway" },
    { boxes: 5000, label: "Every box packed" },
  ],
};

/** Total campaign goal (cash + in-kind), whole USD. */
export const campaignGoalTotalUsd = campaign.goal.cashUsd + campaign.goal.gikUsd;

export function formatUsd(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

/** Clamped 0–100 percentage for progress bars. */
export function pct(value: number, goal: number): number {
  if (goal <= 0) return 0;
  return Math.min(100, Math.max(0, (value / goal) * 100));
}
