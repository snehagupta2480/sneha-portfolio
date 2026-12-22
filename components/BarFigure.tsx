import type { CSSProperties } from "react";
import type { Figure } from "@/lib/content";

export function BarFigure({ figure }: { figure: Figure }) {
  return (
    <figure>
      <figcaption>{figure.title}</figcaption>
      {figure.bars.map((bar, i) => (
        <div key={bar.label} className={i === 1 ? "bar hi" : "bar"}>
          <span>{bar.label}</span>
          <i
            className={figure.axis ? "axis" : undefined}
            style={{ "--from": `${bar.from}%`, "--w": `${bar.to - bar.from}%` } as CSSProperties}
          />
          <strong>{bar.value}</strong>
        </div>
      ))}
      <p className="note">{figure.note}</p>
    </figure>
  );
}
