"use client";

import {
  ACCENT_STORAGE_KEY,
  DEFAULT_ACCENT,
  isAccent,
  type Accent,
} from "@/lib/theme";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

type AccentContextValue = {
  accent: Accent;
  setAccent: (accent: Accent) => void;
};

const AccentContext = createContext<AccentContextValue | null>(null);

function applyAccent(accent: Accent) {
  document.documentElement.setAttribute("data-accent", accent);
}

export function AccentProvider({ children }: { children: React.ReactNode }) {
  const [accent, setAccentState] = useState<Accent>(DEFAULT_ACCENT);

  // The inline script in layout.tsx already set data-accent before paint;
  // sync React state with it, and follow changes made in other tabs.
  useEffect(() => {
    const initial = document.documentElement.getAttribute("data-accent");
    if (isAccent(initial)) setAccentState(initial);

    const onStorage = (event: StorageEvent) => {
      if (event.key !== ACCENT_STORAGE_KEY) return;
      const next = isAccent(event.newValue) ? event.newValue : DEFAULT_ACCENT;
      setAccentState(next);
      applyAccent(next);
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const setAccent = useCallback((next: Accent) => {
    setAccentState(next);
    applyAccent(next);
    try {
      localStorage.setItem(ACCENT_STORAGE_KEY, next);
    } catch {
      // Storage can be unavailable (private mode); the choice still applies.
    }
  }, []);

  return (
    <AccentContext.Provider value={{ accent, setAccent }}>
      {children}
    </AccentContext.Provider>
  );
}

export function useAccent() {
  const context = useContext(AccentContext);
  if (!context) throw new Error("useAccent must be used within AccentProvider");
  return context;
}
