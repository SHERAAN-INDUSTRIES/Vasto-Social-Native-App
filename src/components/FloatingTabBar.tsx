import React from "react";
import type { Tabs } from "expo-router";
import { Pressable, Text, View } from "react-native";
import { VastoIcon, useVastoTheme } from "@/assets/VastoAssets/src";

// Derive the exact tabBar prop type directly from Expo Router's Tabs component.
type FloatingTabBarProps = Parameters<
  NonNullable<React.ComponentProps<typeof Tabs>["tabBar"]>
>[0];

/**
 * Floating pill bottom tab bar matching the Vasto tab screens
 * (`04 Home Feed` through `08 Profile`, light & dark modes).
 *
 * Note: All five tab items are written out as explicit JSX elements
 * (no array mapping) so each tab target is immediately visible and static.
 */
export function FloatingTabBar({
  state,
  emitter,
  navigateToTab: switchTab,
  insets,
}: FloatingTabBarProps) {
  const { theme } = useVastoTheme();

  // Determine the currently active route name from Expo Router's tab state.
  const activeRouteName = state.routes[state.index]?.name;

  const isHomeActive = activeRouteName === "home";
  const isShotsActive = activeRouteName === "shots";
  const isCreateActive = activeRouteName === "create";
  const isGroupsActive = activeRouteName === "groups";
  const isProfileActive = activeRouteName === "profile";

  const navigateToTab = (routeName: string, isFocused: boolean) => {
    const targetRoute = state.routes.find((route) => route.name === routeName);
    if (!targetRoute) return;

    const event = emitter.emit({
      type: "tabPress",
      target: targetRoute.key,
      canPreventDefault: true,
    });

    if (!isFocused && !event.defaultPrevented) {
      switchTab(targetRoute.key);
    }
  };

  return (
    <View
      pointerEvents="box-none"
      className="bg-vasto-bg dark:bg-vasto-bgDark px-3 sm:px-4 pt-1.5"
      // TODO(nativewind): dynamic — safe-area bottom inset varies by device
      style={{ paddingBottom: Math.max(insets.bottom, 12) }}
    >
      <View className="flex-row items-center justify-between rounded-[28px] border border-vasto-border dark:border-vasto-borderDark bg-vasto-surface dark:bg-vasto-surfaceDark px-1.5 sm:px-2 py-1.5 ios:shadow-sm ios:shadow-[#0F1D38]/10 android:shadow-sm dark:shadow-none">
        {/* Tab 1: Home */}
        <Pressable
          accessibilityRole="tab"
          accessibilityState={{ selected: isHomeActive }}
          accessibilityLabel="Home"
          onPress={() => navigateToTab("home", isHomeActive)}
          className={`flex-1 items-center justify-center gap-[3px] rounded-[20px] py-2 ${
            isHomeActive
              ? "bg-vasto-tabActive dark:bg-vasto-tabActiveDark"
              : "bg-transparent"
          }`}
        >
          <VastoIcon
            name="home"
            size={20}
            color={theme.colors.primary}
            strokeWidth={isHomeActive ? 2.2 : 1.9}
          />
          <Text
            numberOfLines={1}
            className={`text-[10px] sm:text-[11px] text-vasto-primary ${
              isHomeActive ? "font-bold" : "font-semibold"
            }`}
          >
            Home
          </Text>
        </Pressable>

        {/* Tab 2: Shots */}
        <Pressable
          accessibilityRole="tab"
          accessibilityState={{ selected: isShotsActive }}
          accessibilityLabel="Shots"
          onPress={() => navigateToTab("shots", isShotsActive)}
          className={`flex-1 items-center justify-center gap-[3px] rounded-[20px] py-2 ${
            isShotsActive
              ? "bg-vasto-tabActive dark:bg-vasto-tabActiveDark"
              : "bg-transparent"
          }`}
        >
          <VastoIcon
            name="shots"
            size={20}
            color={theme.colors.primary}
            strokeWidth={isShotsActive ? 2.2 : 1.9}
          />
          <Text
            numberOfLines={1}
            className={`text-[10px] sm:text-[11px] text-vasto-primary ${
              isShotsActive ? "font-bold" : "font-semibold"
            }`}
          >
            Shots
          </Text>
        </Pressable>

        {/* Tab 3: Create */}
        <Pressable
          accessibilityRole="tab"
          accessibilityState={{ selected: isCreateActive }}
          accessibilityLabel="Create"
          onPress={() => navigateToTab("create", isCreateActive)}
          className={`flex-1 items-center justify-center gap-[3px] rounded-[20px] py-2 ${
            isCreateActive
              ? "bg-vasto-tabActive dark:bg-vasto-tabActiveDark"
              : "bg-transparent"
          }`}
        >
          <VastoIcon
            name="plus"
            size={21}
            color={theme.colors.primary}
            strokeWidth={isCreateActive ? 2.3 : 2}
          />
          <Text
            numberOfLines={1}
            className={`text-[10px] sm:text-[11px] text-vasto-primary ${
              isCreateActive ? "font-bold" : "font-semibold"
            }`}
          >
            Create
          </Text>
        </Pressable>

        {/* Tab 4: Groups */}
        <Pressable
          accessibilityRole="tab"
          accessibilityState={{ selected: isGroupsActive }}
          accessibilityLabel="Groups"
          onPress={() => navigateToTab("groups", isGroupsActive)}
          className={`flex-1 items-center justify-center gap-[3px] rounded-[20px] py-2 ${
            isGroupsActive
              ? "bg-vasto-tabActive dark:bg-vasto-tabActiveDark"
              : "bg-transparent"
          }`}
        >
          <VastoIcon
            name="groups"
            size={20}
            color={theme.colors.primary}
            strokeWidth={isGroupsActive ? 2.2 : 1.9}
          />
          <Text
            numberOfLines={1}
            className={`text-[10px] sm:text-[11px] text-vasto-primary ${
              isGroupsActive ? "font-bold" : "font-semibold"
            }`}
          >
            Groups
          </Text>
        </Pressable>

        {/* Tab 5: Profile */}
        <Pressable
          accessibilityRole="tab"
          accessibilityState={{ selected: isProfileActive }}
          accessibilityLabel="Profile"
          onPress={() => navigateToTab("profile", isProfileActive)}
          className={`flex-1 items-center justify-center gap-[3px] rounded-[20px] py-2 ${
            isProfileActive
              ? "bg-vasto-tabActive dark:bg-vasto-tabActiveDark"
              : "bg-transparent"
          }`}
        >
          <VastoIcon
            name="profile"
            size={20}
            color={theme.colors.primary}
            strokeWidth={isProfileActive ? 2.2 : 1.9}
          />
          <Text
            numberOfLines={1}
            className={`text-[10px] sm:text-[11px] text-vasto-primary ${
              isProfileActive ? "font-bold" : "font-semibold"
            }`}
          >
            Profile
          </Text>
        </Pressable>
      </View>
    </View>
  );
}
