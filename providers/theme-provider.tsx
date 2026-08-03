"use client";

import * as React from "react";

type Theme = "light" | "dark" | "system";

type ThemeProviderProps = {
  children: React.ReactNode;
  defaultTheme?: Theme;
  enableSystem?: boolean;
  storageKey?: string;
  attribute?: "class" | "data-theme";
};

type ThemeContextValue = {
  theme: Theme;
  resolvedTheme: "light" | "dark";
  setTheme: (nextTheme: Theme) => void;
};

const ThemeContext = React.createContext<ThemeContextValue | null>(null);

function getSystemTheme() {
  if (typeof window === "undefined") {
    return "light";
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function applyThemeToDom(resolvedTheme: "light" | "dark", attribute: "class" | "data-theme") {
  if (typeof document === "undefined") {
    return;
  }

  const root = document.documentElement;

  if (attribute === "class") {
    root.classList.remove("light", "dark");
    root.classList.add(resolvedTheme);
    return;
  }

  root.setAttribute("data-theme", resolvedTheme);
}

export function ThemeProvider({
  children,
  defaultTheme = "light",
  enableSystem = true,
  storageKey = "theme",
  attribute = "class",
}: ThemeProviderProps) {
  const [theme, setThemeState] = React.useState<Theme>(() => {
    if (typeof window === "undefined") {
      return defaultTheme;
    }

    return (window.localStorage.getItem(storageKey) as Theme | null) ?? defaultTheme;
  });
  const [resolvedTheme, setResolvedTheme] = React.useState<"light" | "dark">(() => {
    if (typeof window === "undefined") {
      return defaultTheme === "dark" ? "dark" : "light";
    }

    const storedTheme = (window.localStorage.getItem(storageKey) as Theme | null) ?? defaultTheme;
    if (storedTheme === "system" && enableSystem) {
      return getSystemTheme();
    }

    return storedTheme === "dark" ? "dark" : "light";
  });

  const setTheme = React.useCallback(
    (nextTheme: Theme) => {
      setThemeState(nextTheme);

      if (typeof window !== "undefined") {
        window.localStorage.setItem(storageKey, nextTheme);
      }

      const nextResolvedTheme =
        nextTheme === "system" && enableSystem ? getSystemTheme() : nextTheme === "dark" ? "dark" : "light";

      setResolvedTheme(nextResolvedTheme);
      applyThemeToDom(nextResolvedTheme, attribute);
    },
    [attribute, enableSystem, storageKey],
  );

  React.useEffect(() => {
    applyThemeToDom(resolvedTheme, attribute);

    if (!enableSystem || typeof window === "undefined") {
      return;
    }

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const onThemeChange = () => {
      if (theme === "system") {
        const systemTheme = getSystemTheme();
        setResolvedTheme(systemTheme);
        applyThemeToDom(systemTheme, attribute);
      }
    };

    mediaQuery.addEventListener("change", onThemeChange);
    return () => mediaQuery.removeEventListener("change", onThemeChange);
  }, [attribute, enableSystem, resolvedTheme, theme]);

  const contextValue = React.useMemo(
    () => ({
      theme,
      resolvedTheme,
      setTheme,
    }),
    [resolvedTheme, setTheme, theme],
  );

  return <ThemeContext.Provider value={contextValue}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = React.useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider.");
  }

  return context;
}
