// "Descarte" — only the N best event results count for the season standings.
// Stored per grid in config/tenant → dropResults: { [gridId]: { enabled, count } }

export interface DropResultsSetting {
	enabled: boolean;
	count: number;
}

export type DropResultsConfig = Record<string, DropResultsSetting>;

// Feature is only active for the Brazuka tenant
export const DROP_RESULTS_ENABLED = import.meta.env.VITE_TENANT === "brazuka";

// Returns how many results count for this grid, or null when the rule is off
export function getKeepBestCount(
	config: DropResultsConfig | undefined,
	gridId: string,
): number | null {
	if (!DROP_RESULTS_ENABLED) return null;
	const setting = config?.[gridId];
	if (!setting?.enabled) return null;
	const count = Math.floor(Number(setting.count));
	if (!Number.isFinite(count) || count < 1) return null;
	return count;
}

// Sums only the best `keep` results; drivers with `keep` or fewer results are unaffected
export function sumBestResults(eventPts: number[], keep: number | null): number {
	const list = keep !== null && eventPts.length > keep
		? [...eventPts].sort((a, b) => b - a).slice(0, keep)
		: eventPts;
	return list.reduce((sum, p) => sum + p, 0);
}
