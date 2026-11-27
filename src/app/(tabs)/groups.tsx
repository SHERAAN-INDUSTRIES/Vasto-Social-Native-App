import React, { useState } from "react";
import { Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { VastoIcon, useVastoTheme } from "@/assets/VastoAssets/src";

// Local static placeholder community data (`07 Groups (1)` & `07 Groups • Dark`).
const PLACEHOLDER_COMMUNITIES = {
  c1: {
    name: "Design Circle",
    meta: "2.4k members • 12 new posts",
  },
  c2: {
    name: "Nairobi Creators",
    meta: "8.1k members • 4 new posts",
  },
  c3: {
    name: "Tech & Builders",
    meta: "1.2k members • 9 new posts",
  },
  discover: {
    eyebrow: "CREATIVE MINDS",
    headline: "A space for ideas that deserve to be seen.",
    meta: "Join • 4.6k members",
  },
} as const;

/**
 * Communities / Groups screen (`src/app/(tabs)/groups.tsx`).
 * Implements `07 Groups (1)` and `07 Groups • Dark` with literal JSX rows.
 */
export default function GroupsScreen() {
  const { theme } = useVastoTheme();

  // Local UI-only state for the search input and Discover card join toggle.
  const [searchQuery, setSearchQuery] = useState("");
  const [joinedDiscover, setJoinedDiscover] = useState(false);

  return (
    <SafeAreaView
      edges={["top"]}
      className="flex-1 bg-vasto-bg dark:bg-vasto-bgDark"
    >
      <ScrollView
        contentContainerClassName="px-4 pt-1.5 pb-6"
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Top header */}
        <View className="mb-[18px] flex-row items-center justify-between">
          <Text className="text-[24px] font-extrabold tracking-[-0.5px] text-vasto-text dark:text-vasto-textDark">
            Communities
          </Text>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Create community"
            hitSlop={8}
          >
            <VastoIcon name="plus" size={22} color={theme.colors.primary} />
          </Pressable>
        </View>

        {/* Search input pill */}
        <View className="mb-6 min-h-[46px] flex-row items-center gap-2.5 rounded-[14px] border border-vasto-border dark:border-vasto-borderDark bg-white dark:bg-[#172237] px-3.5">
          <VastoIcon name="search" size={16} color={theme.colors.textMuted} />
          <TextInput
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search communities"
            placeholderTextColor={theme.colors.textMuted}
            className="flex-1 py-2.5 text-[13px] text-vasto-text dark:text-vasto-textDark"
          />
        </View>

        {/* Your communities list — each row rendered explicitly */}
        <Text className="mb-4 text-[15px] font-bold text-vasto-text dark:text-vasto-textDark">
          Your communities
        </Text>

        <View className="mb-8 gap-6">
          {/* Community 1 */}
          <Pressable
            accessibilityRole="button"
            className="flex-row items-center gap-3.5 active:opacity-70"
          >
            <View className="h-[46px] w-[46px] rounded-full bg-vasto-primary" />
            <View className="flex-1 gap-[3px]">
              <Text className="text-[15px] font-bold text-vasto-text dark:text-vasto-textDark">
                {PLACEHOLDER_COMMUNITIES.c1.name}
              </Text>
              <Text className="text-[12px] text-vasto-textSecondary dark:text-vasto-textSecondaryDark">
                {PLACEHOLDER_COMMUNITIES.c1.meta}
              </Text>
            </View>
            <VastoIcon
              name="chevron-right"
              size={18}
              color={theme.colors.textMuted}
            />
          </Pressable>

          {/* Community 2 */}
          <Pressable
            accessibilityRole="button"
            className="flex-row items-center gap-3.5 active:opacity-70"
          >
            <View className="h-[46px] w-[46px] rounded-full bg-vasto-secondary" />
            <View className="flex-1 gap-[3px]">
              <Text className="text-[15px] font-bold text-vasto-text dark:text-vasto-textDark">
                {PLACEHOLDER_COMMUNITIES.c2.name}
              </Text>
              <Text className="text-[12px] text-vasto-textSecondary dark:text-vasto-textSecondaryDark">
                {PLACEHOLDER_COMMUNITIES.c2.meta}
              </Text>
            </View>
            <VastoIcon
              name="chevron-right"
              size={18}
              color={theme.colors.textMuted}
            />
          </Pressable>

          {/* Community 3 */}
          <Pressable
            accessibilityRole="button"
            className="flex-row items-center gap-3.5 active:opacity-70"
          >
            <View className="h-[46px] w-[46px] rounded-full bg-vasto-accent" />
            <View className="flex-1 gap-[3px]">
              <Text className="text-[15px] font-bold text-vasto-text dark:text-vasto-textDark">
                {PLACEHOLDER_COMMUNITIES.c3.name}
              </Text>
              <Text className="text-[12px] text-vasto-textSecondary dark:text-vasto-textSecondaryDark">
                {PLACEHOLDER_COMMUNITIES.c3.meta}
              </Text>
            </View>
            <VastoIcon
              name="chevron-right"
              size={18}
              color={theme.colors.textMuted}
            />
          </Pressable>
        </View>

        {/* Discover section */}
        <Text className="mb-4 text-[15px] font-bold text-vasto-text dark:text-vasto-textDark">
          Discover
        </Text>

        <Pressable
          accessibilityRole="button"
          onPress={() => setJoinedDiscover((prev) => !prev)}
          className="gap-1.5 rounded-[20px] bg-vasto-surfaceSoft dark:bg-vasto-surfaceSoftDark px-[18px] py-[18px] active:opacity-85"
        >
          <Text className="text-[11px] font-extrabold tracking-[0.4px] text-vasto-primary">
            {PLACEHOLDER_COMMUNITIES.discover.eyebrow}
          </Text>

          <Text className="text-[15px] font-extrabold leading-[21px] text-vasto-text dark:text-vasto-textDark">
            {PLACEHOLDER_COMMUNITIES.discover.headline}
          </Text>

          <Text className="mt-0.5 text-[12px] text-vasto-textSecondary dark:text-vasto-textSecondaryDark">
            {joinedDiscover
              ? "Joined • 4.6k members"
              : PLACEHOLDER_COMMUNITIES.discover.meta}
          </Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}
