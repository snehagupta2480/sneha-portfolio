import Link from "next/link";
import { ROLES, roles, type Role } from "@/lib/content";

type Stop = {
  name: string;
  when: string;
  href: string;
  on: Role[];
};

const STOPS: Record<string, Stop> = {
  quickai: { name: "QuickAI", when: "Aug 2025", href: "/projects/quickai", on: ["software", "product"] },
  natwest: { name: "NatWest Group", when: "May 2026", href: "#natwest", on: ["software", "data", "product"] },
  routesarthi: { name: "RouteSarthi", when: "Jun 2026", href: "/projects/routesarthi", on: ["software", "data", "product"] },
  ids: { name: "IDS research", when: "Aug 2026", href: "/projects/ids-evaluation", on: ["data"] },
  amazon: { name: "Amazon", when: "Jan 2027", href: "#amazon", on: ["software"] },
};

type Layout = {
  className: string;
  viewBox: string;
  lines: Record<Role, string>;
  /** Marker x, y, width and height, then label x and y. */
  stops: Record<string, [number, number, number, number, number, number]>;
};

const LAYOUTS: Layout[] = [
  {
    className: "wide",
    viewBox: "57 26 1063 184",
    lines: {
      software: "M70 125H1040",
      data: "M390 112H650L714 48H850",
      product: "M70 138H650",
    },
    stops: {
      quickai: [59, 114, 22, 35, 59, 182],
      natwest: [379, 101, 22, 48, 379, 182],
      routesarthi: [639, 101, 22, 48, 639, 182],
      ids: [839, 37, 22, 22, 875, 46],
      amazon: [1029, 114, 22, 22, 1029, 182],
    },
  },
  {
    className: "tall",
    viewBox: "7 0 333 440",
    lines: {
      software: "M33 30V410",
      data: "M46 120V210L100 264V300",
      product: "M20 30V210",
    },
    stops: {
      quickai: [9, 19, 35, 22, 78, 28],
      natwest: [9, 109, 48, 22, 78, 118],
      routesarthi: [9, 199, 48, 22, 78, 196],
      ids: [89, 289, 22, 22, 128, 298],
      amazon: [22, 399, 22, 22, 78, 408],
    },
  },
];

export function RoleMap({ role }: { role: Role }) {
  return (
    <div className="map">
      <nav className="roles" aria-label="Role">
        <span className="legend">Choose a line to see my work for</span>
        {ROLES.map((r) => (
          <Link key={r} href={roles[r].path} scroll={false} data-line={r} aria-current={r === role ? "page" : undefined}>
            <span>{roles[r].label}</span>
          </Link>
        ))}
      </nav>
      <p className="hint">Select a station to see the details.</p>
      {LAYOUTS.map((layout) => (
        <svg key={layout.className} className={layout.className} viewBox={layout.viewBox} role="group" aria-label="Timeline of my work, drawn as a railway map">
          {ROLES.map((r) => (
            <path key={r} className="seg" d={layout.lines[r]} />
          ))}
          <path className="seg on" d={layout.lines[role]} pathLength={1} />
          {Object.entries(layout.stops).map(([id, [x, y, width, height, tx, ty]]) => {
            const stop = STOPS[id];
            return (
              <Link key={id} href={stop.href} className={stop.on.includes(role) ? "stop" : "stop off"}>
                {/* Invisible area that makes the gap between marker and label clickable. */}
                <rect className="hit" x={x} y={Math.min(y, ty - 18)} width={tx - x + 125} height={Math.max(y + height, ty + 26) - Math.min(y, ty - 18)} />
                <rect x={x} y={y} width={width} height={height} rx={11} />
                <text x={tx} y={ty}>{stop.name}</text>
                <text x={tx} y={ty + 21} className="when">{stop.when}</text>
              </Link>
            );
          })}
        </svg>
      ))}
    </div>
  );
}
