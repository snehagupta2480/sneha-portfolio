import type { Flow } from "@/lib/content";

/** Shows how a request moves through an app, drawn like the railway map. */
export function FlowFigure({ flow }: { flow: Flow }) {
  return (
    <figure>
      <figcaption>{flow.title}</figcaption>
      <ol className="flow">
        {flow.steps.map((step) => (
          <li key={step.name}>
            <strong>{step.name}</strong>
            <span>{step.detail}</span>
          </li>
        ))}
      </ol>
      <p className="note">{flow.note}</p>
    </figure>
  );
}
