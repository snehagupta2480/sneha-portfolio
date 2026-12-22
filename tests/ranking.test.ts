import { describe, expect, it } from "vitest";
import { rankRoutes, type Route } from "@/lib/ranking";

const cheap: Route = { name: "cheap", fare: 500, hours: 30, onTime: 0.4, transfers: 2 };
const fast: Route = { name: "fast", fare: 2000, hours: 15, onTime: 0.9, transfers: 0 };
const only = (key: string) => ({ cost: 0, time: 0, reliability: 0, transfers: 0, [key]: 10 });

describe("rankRoutes", () => {
  it("puts the cheapest route first when only cost matters", () => {
    expect(rankRoutes([fast, cheap], only("cost")).map((r) => r.name)).toEqual(["cheap", "fast"]);
  });

  it.each(["time", "reliability", "transfers"])("prefers the better route on %s", (key) => {
    expect(rankRoutes([cheap, fast], only(key))[0].name).toBe("fast");
  });

  it("scores from 0 to 100", () => {
    expect(rankRoutes([cheap, fast], only("time")).map((r) => r.score)).toEqual([100, 0]);
  });

  it("handles identical routes, zero weights and an empty list", () => {
    expect(rankRoutes([fast, fast], only("cost")).map((r) => r.score)).toEqual([100, 100]);
    expect(rankRoutes([cheap, fast], only("none")).map((r) => r.score)).toEqual([0, 0]);
    expect(rankRoutes([], only("cost"))).toEqual([]);
  });
});
