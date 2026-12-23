import { useEffect, useState } from "react";

const STORAGE_KEY = "icc-motion-paused";
function readPreference(): boolean | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === null ? null : value === "true";
  } catch { return null; }
}

export function useMotionPreference() {
  const [manual, setManual] = useState<boolean | null>(readPreference);
  const [system, setSystem] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [hidden, setHidden] = useState(() => document.hidden);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMotion = () => setSystem(media.matches);
    const onVisible = () => setHidden(document.hidden);
    media.addEventListener("change", onMotion);
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      media.removeEventListener("change", onMotion);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, []);
  const paused = system || manual === true;
  const toggle = () => {
    if (system) return;
    const next = !paused;
    setManual(next);
    try { localStorage.setItem(STORAGE_KEY, String(next)); } catch { /* storage unavailable */ }
  };
  return { paused, hidden, toggle, systemReduced: system };
}
