"use client";

import { useMemo, useState } from "react";
import { rankRoutes, type Route, type Weights } from "@/lib/ranking";

const SAMPLE: Route[] = [
  { name: "Direct express", fare: 1450, hours: 21, onTime: 0.62, transfers: 0 },
  { name: "Premium direct", fare: 2900, hours: 17, onTime: 0.88, transfers: 0 },
  { name: "One change, short wait", fare: 1100, hours: 19, onTime: 0.41, transfers: 1 },
  { name: "One change, long wait", fare: 1250, hours: 25, onTime: 0.83, transfers: 1 },
  { name: "Two changes, cheapest", fare: 780, hours: 29, onTime: 0.57, transfers: 2 },
];

const FACTORS: { key: keyof Weights; label: string }[] = [
  { key: "cost", label: "Low cost" },
  { key: "time", label: "Short journey" },
  { key: "reliability", label: "On time" },
  { key: "transfers", label: "Few changes" },
];

const START: Weights = { cost: 5, time: 5, reliability: 5, transfers: 5 };

export function RankingDemo() {
  const [weights, setWeights] = useState(START);
  const ranked = useMemo(() => rankRoutes(SAMPLE, weights), [weights]);
  const none = Object.values(weights).every((w) => w === 0);

  return (
    <div className="demo">
      <fieldset>
        <legend>What matters to you?</legend>
        {FACTORS.map(({ key, label }) => (
          <label key={key}>
            <span>{label}</span>
            <input
              type="range"
              min={0}
              max={10}
              value={weights[key]}
              onChange={(e) => setWeights({ ...weights, [key]: Number(e.target.value) })}
            />
            <output>{weights[key]}</output>
          </label>
        ))}
        <button className="text-button" type="button" onClick={() => setWeights(START)}>
          Reset
        </button>
      </fieldset>
      {none ? (
        <p className="empty">Move at least one slider above 0 to rank the routes.</p>
      ) : (
        <ol className="ranked">
          {ranked.map((route) => (
            <li key={route.name}>
              <div>
                <strong>{route.name}</strong>
                <span>
                  ₹{route.fare.toLocaleString("en-IN")}, {route.hours} h, {Math.round(route.onTime * 100)}% on time,{" "}
                  {route.transfers === 0 ? "direct" : `${route.transfers} ${route.transfers === 1 ? "change" : "changes"}`}
                </span>
                <i style={{ width: `${route.score}%` }} />
              </div>
              <b>{route.score}</b>
            </li>
          ))}
        </ol>
      )}
      <p className="sr" role="status">{none ? "No ranking" : `Best match: ${ranked[0].name}`}</p>
    </div>
  );
}
