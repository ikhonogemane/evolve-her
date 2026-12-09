"use client";

import { useSyncExternalStore } from "react";

// The <html> element's "dark" class is the single source of truth.
// layout.tsx sets it before the page paints; this button reads and flips it.
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
}
const isDark = () => document.documentElement.classList.contains("dark");
const isDarkOnServer = () => false;

export default function ThemeToggle() {
  const dark = useSyncExternalStore(subscribe, isDark, isDarkOnServer);

  function toggle() {
    const next = !dark;
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("eh-mode", next ? "dark" : "light");
    } catch {
      /* storage blocked: the choice just isn't remembered */
    }
  }

  return (
    <button type="button" className="mode" aria-pressed={dark} onClick={toggle}>
      <i aria-hidden="true" />
      <b>{dark ? "Light mode" : "Dark mode"}</b>
    </button>
  );
}
