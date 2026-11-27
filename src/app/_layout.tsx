import "../global.css";
import React, { useEffect } from "react";
import { useColorScheme as useSystemColorScheme } from "react-native";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useColorScheme as useNativeWindColorScheme } from "nativewind";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { VastoThemeProvider, useVastoTheme } from "@/assets/VastoAssets/src";

/**
 * Keeps both the Vasto theme context and NativeWind's `dark:` class scheme
 * synchronized with the device's OS appearance by default (and any manual
 * theme preview toggle via `useVastoTheme().toggleMode()`).
 */
function RootNavigator() {
  const systemScheme = useSystemColorScheme();
  const { mode, setMode } = useVastoTheme();
  const { setColorScheme } = useNativeWindColorScheme();

  // Follow device default theme whenever the OS color scheme changes.
  useEffect(() => {
    setMode(systemScheme === "dark" ? "dark" : "light");
  }, [systemScheme, setMode]);

  // Mirror the active Vasto mode to NativeWind so `dark:` utilities stay in sync.
  useEffect(() => {
    setColorScheme(mode);
  }, [mode, setColorScheme]);

  return (
    <>
      <StatusBar style={mode === "dark" ? "light" : "dark"} />
      <Stack screenOptions={{ headerShown: false }} />
    </>
  );
}

/**
 * Root application layout: provides SafeArea insets, the Vasto design token
 * theme context, and the top-level Expo Router stack navigator.
 */
export default function RootLayout() {
  const systemScheme = useSystemColorScheme();

  return (
    <SafeAreaProvider>
      <VastoThemeProvider
        initialMode={systemScheme === "dark" ? "dark" : "light"}
        initialPalette="vasto"
      >
        <RootNavigator />
      </VastoThemeProvider>
    </SafeAreaProvider>
  );
}
