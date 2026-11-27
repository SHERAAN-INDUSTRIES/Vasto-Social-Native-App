import React from "react";
import { Pressable, SafeAreaView, Text, View } from "react-native";
import { useVastoTheme } from "../src/theme/useVastoTheme";
import { createVastoStyles } from "../src/styles/createStyles";
import { VastoIcon } from "../src/icons/VastoIcon";

export function ThemeExample() {
  const { theme, mode, toggleMode, setPalette } = useVastoTheme();
  const styles = createVastoStyles(theme);

  return (
    <SafeAreaView style={styles.screen}>
      <View style={{ padding: theme.spacing[5], gap: theme.spacing[4] }}>
        <Text style={styles.title}>Welcome to Vasto</Text>
        <Text style={styles.body}>Your world. Your people. Your Vasto.</Text>
        <Pressable style={styles.primaryButton} onPress={toggleMode}>
          <Text style={styles.primaryButtonText}>Switch to {mode === "light" ? "dark" : "light"} mode</Text>
        </Pressable>
        <View style={{ flexDirection: "row", gap: 12 }}>
          <Pressable onPress={() => setPalette("vasto")}><Text style={{ color: theme.colors.primary }}>Vasto</Text></Pressable>
          <Pressable onPress={() => setPalette("ocean")}><Text style={{ color: theme.colors.primary }}>Ocean</Text></Pressable>
          <Pressable onPress={() => setPalette("violet")}><Text style={{ color: theme.colors.primary }}>Violet</Text></Pressable>
        </View>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
          <VastoIcon name="heart" color={theme.colors.like} size={26} />
          <VastoIcon name="message" color={theme.colors.icon} size={26} />
          <VastoIcon name="home" color={theme.colors.primary} size={26} />
        </View>
      </View>
    </SafeAreaView>
  );
}
