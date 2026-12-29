import React, {
  createContext,
  useCallback,
  useContext,
  useLayoutEffect,
  useMemo,
  useState,
} from "react";
import { defaults, resolveTokens } from "./tokens.js";
const ThemeContext = createContext(null);
const STORAGE_KEY = "ellie-studio-v3";
function readSettings(storageKey) {
  try {
    return {
      ...defaults,
      ...JSON.parse(localStorage.getItem(storageKey) || "{}"),
    };
  } catch {
    return { ...defaults };
  }
}
export function ThemeProvider({
  children,
  storageKey = STORAGE_KEY,
  initialSettings,
  applyToDocument = true,
}) {
  const [settings, setSettings] = useState(() => ({
    ...readSettings(storageKey),
    ...initialSettings,
  }));
  const tokens = useMemo(() => resolveTokens(settings), [settings]);
  const update = useCallback(
    (patch) =>
      setSettings((previous) => ({
        ...previous,
        ...(typeof patch === "function" ? patch(previous) : patch),
      })),
    [],
  );
  // Resetting the appearance should not switch the visitor's current mode.
  const reset = useCallback(
    () => setSettings(({ view }) => ({ ...defaults, view })),
    [],
  );
  useLayoutEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(settings));
    } catch {}
    if (!applyToDocument) return;
    const root = document.documentElement;
    Object.entries(tokens).forEach(([name, value]) =>
      root.style.setProperty(name, value),
    );
    root.style.colorScheme = settings.mode === "light" ? "light" : "dark";
  }, [settings, tokens, storageKey, applyToDocument]);
  const value = useMemo(
    () => ({ settings, tokens, update, reset }),
    [settings, tokens, update, reset],
  );
  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}
export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used within ThemeProvider");
  return context;
}
