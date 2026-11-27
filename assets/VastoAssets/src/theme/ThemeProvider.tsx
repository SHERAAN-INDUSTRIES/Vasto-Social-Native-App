import React, { createContext, useCallback, useMemo, useState } from "react";
import { getVastoTheme, ThemeMode, ThemePalette, VastoTheme } from "./theme";

type VastoThemeContextValue = {
  theme: VastoTheme;
  mode: ThemeMode;
  palette: ThemePalette;
  setMode: (mode: ThemeMode) => void;
  toggleMode: () => void;
  setPalette: (palette: ThemePalette) => void;
};

export const VastoThemeContext = createContext<VastoThemeContextValue | undefined>(undefined);

type Props = {
  children: React.ReactNode;
  initialMode?: ThemeMode;
  initialPalette?: ThemePalette;
};

export function VastoThemeProvider({
  children,
  initialMode = "light",
  initialPalette = "vasto",
}: Props) {
  const [mode, setMode] = useState<ThemeMode>(initialMode);
  const [palette, setPalette] = useState<ThemePalette>(initialPalette);
  const toggleMode = useCallback(() => setMode((current) => current === "light" ? "dark" : "light"), []);
  const theme = useMemo(() => getVastoTheme(mode, palette), [mode, palette]);
  const value = useMemo(
    () => ({ theme, mode, palette, setMode, toggleMode, setPalette }),
    [theme, mode, palette, toggleMode],
  );

  return <VastoThemeContext.Provider value={value}>{children}</VastoThemeContext.Provider>;
}
