"use client";

export function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Storage can be blocked. The switch still works for this visit.
    }
  }

  // Both labels are rendered and CSS shows one, so server and browser HTML match.
  return (
    <button className="theme" type="button" onClick={toggle}>
      <span className="when-light">Dark<span className="sr"> mode</span></span>
      <span className="when-dark">Light<span className="sr"> mode</span></span>
    </button>
  );
}
