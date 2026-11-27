import React from "react";
import { Tabs } from "expo-router";
import { FloatingTabBar } from "@/components/FloatingTabBar";

/**
 * Main tab navigator (`src/app/(tabs)/_layout.tsx`).
 * Uses a custom floating pill bar (`FloatingTabBar`) matching the five
 * primary Vasto tabs: Home, Shots, Create, Groups, and Profile.
 */
export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{ headerShown: false }}
      tabBar={(props) => <FloatingTabBar {...props} />}
    >
      <Tabs.Screen name="home" />
      <Tabs.Screen name="shots" />
      <Tabs.Screen name="create" />
      <Tabs.Screen name="groups" />
      <Tabs.Screen name="profile" />
    </Tabs>
  );
}
