import { useContext } from "react";
import { VastoThemeContext } from "./ThemeProvider";

export function useVastoTheme() {
  const context = useContext(VastoThemeContext);
  if (!context) {
    throw new Error("useVastoTheme must be used inside VastoThemeProvider");
  }
  return context;
}
