import { StyleSheet } from "react-native";
import { VastoTheme } from "../theme/theme";

export function createVastoStyles(theme: VastoTheme) {
  return StyleSheet.create({
    screen: { flex: 1, backgroundColor: theme.colors.background },
    surface: { backgroundColor: theme.colors.surface, borderRadius: theme.radius.lg },
    title: { color: theme.colors.text, fontSize: theme.typography.size["2xl"], fontWeight: "700" },
    body: { color: theme.colors.text, fontSize: theme.typography.size.md, lineHeight: theme.typography.size.md * theme.typography.lineHeight.normal },
    secondary: { color: theme.colors.textSecondary },
    input: {
      minHeight: 48, paddingHorizontal: theme.spacing[4], borderRadius: theme.radius.md,
      backgroundColor: theme.colors.inputBackground, borderWidth: 1, borderColor: theme.colors.border,
      color: theme.colors.text,
    },
    primaryButton: {
      minHeight: 50, borderRadius: theme.radius.md, backgroundColor: theme.colors.primary,
      alignItems: "center", justifyContent: "center", paddingHorizontal: theme.spacing[5],
    },
    primaryButtonText: { color: theme.colors.primaryText, fontWeight: "700", fontSize: theme.typography.size.md },
    divider: { height: StyleSheet.hairlineWidth, backgroundColor: theme.colors.border },
    avatar: { width: 44, height: 44, borderRadius: theme.radius.pill, backgroundColor: theme.colors.secondary },
    sheet: {
      backgroundColor: theme.colors.surface, borderTopLeftRadius: theme.radius.xl,
      borderTopRightRadius: theme.radius.xl, padding: theme.spacing[5],
    },
    tabBar: {
      flexDirection: "row", backgroundColor: theme.colors.surface,
      borderColor: theme.colors.border, borderWidth: 1, borderRadius: theme.radius.xl,
      padding: theme.spacing[2],
    },
  });
}
