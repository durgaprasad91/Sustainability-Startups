export function formatFunding(amount?: number) {
  if (!amount) return "$0";
  if (amount >= 1_000_000_000) return `$${(amount / 1_000_000_000).toFixed(1)}B`;
  if (amount >= 1_000_000) return `$${(amount / 1_000_000).toFixed(1)}M`;
  if (amount >= 1_000) return `$${(amount / 1_000).toFixed(1)}K`;
  return `$${amount.toLocaleString()}`;
}

export function cleanLocation(loc?: string) {
  if (!loc) return "";
  return loc.replace(", India", "");
}

export function formatStage(stage?: string) {
  if (!stage) return "";
  return stage.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}
