"use client";

import { useEffect, useState } from "react";

type State = "idle" | "copied" | "failed";
const LABELS: Record<State, string> = {
  idle: "Copy email",
  copied: "Copied",
  failed: "Couldn’t copy",
};

export function CopyButton({ text }: { text: string }) {
  const [state, setState] = useState<State>("idle");

  useEffect(() => {
    if (state === "idle") return;
    const timer = setTimeout(() => setState("idle"), 2000);
    return () => clearTimeout(timer);
  }, [state]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setState("copied");
    } catch {
      setState("failed");
    }
  }

  return (
    <button className="copy" type="button" onClick={copy}>
      <span aria-live="polite">{LABELS[state]}</span>
    </button>
  );
}
