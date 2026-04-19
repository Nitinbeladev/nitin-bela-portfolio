"use client";

import * as React from "react";

type Theme = "dark" | "light";

interface ThemeContextValue {
  theme: Theme;
  toggle: () => void;
}

const ThemeContext = React.createContext<ThemeContextValue>({
  theme: "dark",
  toggle: () => {},
});

export function useTheme() {
  return React.useContext(ThemeContext);
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  // Read directly from the DOM attribute — the blocking inline script in
  // layout.tsx already set it before React hydrates, so this is always correct.
  const getTheme = (): Theme => {
    if (typeof document === "undefined") return "dark";
    return (document.documentElement.getAttribute("data-theme") as Theme) ?? "dark";
  };

  const [theme, setTheme] = React.useState<Theme>("dark");

  // After hydration, sync state with what the DOM actually reflects
  React.useEffect(() => {
    setTheme(getTheme());
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggle = React.useCallback(() => {
    const current = document.documentElement.getAttribute("data-theme") as Theme ?? "dark";
    const next: Theme = current === "dark" ? "light" : "dark";

    // Apply to DOM — CSS responds immediately via [data-theme] selectors
    document.documentElement.setAttribute("data-theme", next);
    // Persist
    localStorage.setItem("portfolio-theme", next);
    // Sync React state for icon update
    setTheme(next);
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, toggle }}>
      {children}
    </ThemeContext.Provider>
  );
}
