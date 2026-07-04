import { LightningIcon } from "@phosphor-icons/react/ssr";
import { campaign, formatUsd } from "@/content/campaign";

/**
 * Matching-challenge banner. Renders nothing until leadership signs a match
 * donor and flips `campaign.match.active` (never claim a match early — see
 * tasks/01-campaign-hub-page.md). Shared by /campaign and /donate (task 02).
 */
export function CampaignMatchBanner() {
  const { match } = campaign;
  if (!match.active) return null;

  return (
    <div className="border-y border-border bg-surface-2 px-5 py-4 sm:px-6">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center gap-3">
        <LightningIcon className="h-6 w-6 shrink-0 text-primary" weight="duotone" aria-hidden="true" />
        <p className="text-sm font-semibold text-ink sm:text-base">
          Every gift is being matched
          {match.sponsorName ? <> by {match.sponsorName}</> : null}
          {match.amountUsd ? <> — up to {formatUsd(match.amountUsd)}</> : null}
          {match.endsAt ? (
            <span className="font-normal text-ink-soft">
              {" "}
              · through{" "}
              {new Date(`${match.endsAt}T00:00:00`).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
              })}
            </span>
          ) : null}
        </p>
      </div>
    </div>
  );
}
