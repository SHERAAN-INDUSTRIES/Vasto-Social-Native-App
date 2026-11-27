export type ThemeMode = "light" | "dark";
export type ThemePalette = "vasto" | "ocean" | "violet";

const shared = {
  spacing: { 0: 0, 1: 4, 2: 8, 3: 12, 4: 16, 5: 20, 6: 24, 7: 28, 8: 32, 10: 40, 12: 48, 16: 64 },
  radius: { xs: 6, sm: 10, md: 14, lg: 20, xl: 28, pill: 999 },
  typography: {
    family: { regular: undefined, medium: undefined, semibold: undefined, bold: undefined },
    size: { xs: 11, sm: 13, md: 15, lg: 17, xl: 20, "2xl": 24, "3xl": 30, "4xl": 36 },
    lineHeight: { tight: 1.2, normal: 1.45, relaxed: 1.65 },
  },
  iconSize: { xs: 14, sm: 18, md: 22, lg: 26, xl: 32, "2xl": 40 },
  motion: { fast: 140, normal: 220, slow: 360 },
};

const palettes = {
  vasto: { primary: "#347FF2", primaryStrong: "#246BE0", primarySoft: "#EAF2FF", secondary: "#6858F5", accent: "#20C2D2" },
  ocean: { primary: "#1687C9", primaryStrong: "#096DAA", primarySoft: "#E3F4FC", secondary: "#4266D5", accent: "#27B9B0" },
  violet: { primary: "#7657EE", primaryStrong: "#6041D8", primarySoft: "#F0ECFF", secondary: "#4D72EA", accent: "#25B9CF" },
};

const neutrals = {
  light: {
    background: "#F6F8FC", surface: "#FFFFFF", surfaceRaised: "#FFFFFF", surfaceSoft: "#EEF3FB",
    surfaceMuted: "#E5ECF6", text: "#111A2E", textSecondary: "#647692", textMuted: "#8291A8",
    border: "#DCE5F1", borderStrong: "#C8D5E6", overlay: "rgba(13, 24, 43, 0.42)",
    danger: "#F0444A", dangerSoft: "#FDEBEC", success: "#16A36A", warning: "#D88A19",
    like: "#F0444A", icon: "#647692", inverseText: "#FFFFFF",
  },
  dark: {
    background: "#0B1223", surface: "#151F32", surfaceRaised: "#1E2A40", surfaceSoft: "#202D43",
    surfaceMuted: "#293750", text: "#F4F7FC", textSecondary: "#9AAAC0", textMuted: "#75869F",
    border: "#30405A", borderStrong: "#40536F", overlay: "rgba(0, 0, 0, 0.62)",
    danger: "#FF7076", dangerSoft: "#3A2532", success: "#43C994", warning: "#F1B85B",
    like: "#FF7076", icon: "#9AAAC0", inverseText: "#10192B",
  },
};

export const designTokens = shared;

export function createPalette(mode: ThemeMode, palette: ThemePalette = "vasto") {
  const brand = palettes[palette];
  const neutral = neutrals[mode];
  return {
    ...shared,
    mode,
    palette,
    colors: {
      ...neutral,
      ...brand,
      primaryText: mode === "light" ? "#FFFFFF" : "#071326",
      tabActiveBackground: mode === "light" ? "#EAF2FF" : "#263550",
      inputBackground: mode === "light" ? "#FFFFFF" : "#172237",
      keyboardBackground: mode === "light" ? "#D4D8E0" : "#1C273A",
      keyboardKey: mode === "light" ? "#FFFFFF" : "#39475F",
      sheetHandle: mode === "light" ? "#E1E7F0" : "#344258",
    },
    elevation: {
      card: mode === "light" ? 2 : 0,
      floating: mode === "light" ? 5 : 0,
      sheet: mode === "light" ? 8 : 0,
    },
  };
}
