import { createPalette, ThemeMode, ThemePalette } from "./tokens";

export type VastoTheme = ReturnType<typeof createPalette>;
export type { ThemeMode, ThemePalette };

export const getVastoTheme = (mode: ThemeMode = "light", palette: ThemePalette = "vasto") =>
  createPalette(mode, palette);
