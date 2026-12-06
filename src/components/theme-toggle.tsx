"use client";

import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

export default function ThemeToggle() {
  // false during static rendering and hydration, true afterwards.
  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const { resolvedTheme, setTheme } = useTheme();

  // The resolved theme is unknown during static rendering.
  if (!mounted) {
    return <span aria-hidden>[&nbsp;&nbsp;&nbsp;&nbsp;]</span>;
  }

  const next = resolvedTheme === "dark" ? "light" : "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(next)}
      aria-label={`Switch to ${next} theme`}
    >
      [{next}]
    </button>
  );
}
