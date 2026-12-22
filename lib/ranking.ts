/** Weighted route ranking, used by the demo on the RouteSarthi page. */

export type Route = {
  name: string;
  fare: number;
  hours: number;
  /** Chance of arriving on time, from 0 to 1. */
  onTime: number;
  transfers: number;
};

export type Weights = {
  cost: number;
  time: number;
  reliability: number;
  transfers: number;
};

export type RankedRoute = Route & { score: number };

/** Maps values to 0–1, where 1 is best. If all values match, they all score 1. */
function normalise(values: number[], better: "low" | "high"): number[] {
  const min = Math.min(...values);
  const max = Math.max(...values);
  if (min === max) return values.map(() => 1);
  return values.map((v) =>
    better === "low" ? (max - v) / (max - min) : (v - min) / (max - min),
  );
}

/** Scores routes from 0 to 100 and returns them best first. Ties keep their order. */
export function rankRoutes(routes: Route[], weights: Weights): RankedRoute[] {
  if (routes.length === 0) return [];
  const factors: [number, number[]][] = [
    [weights.cost, normalise(routes.map((r) => r.fare), "low")],
    [weights.time, normalise(routes.map((r) => r.hours), "low")],
    [weights.reliability, normalise(routes.map((r) => r.onTime), "high")],
    [weights.transfers, normalise(routes.map((r) => r.transfers), "low")],
  ];
  const total = factors.reduce((sum, [weight]) => sum + weight, 0);

  return routes
    .map((route, i) => ({
      ...route,
      score:
        total === 0
          ? 0
          : Math.round(
              (100 * factors.reduce((sum, [w, s]) => sum + w * s[i], 0)) / total,
            ),
    }))
    .sort((a, b) => b.score - a.score);
}
