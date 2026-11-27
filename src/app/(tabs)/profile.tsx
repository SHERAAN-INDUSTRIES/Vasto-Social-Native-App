import React, { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { VastoIcon, useVastoTheme } from "@/assets/VastoAssets/src";
import { PrimaryButton } from "@/components/PrimaryButton";

// Local static placeholder profile data (`08 Profile` & `08 Profile • Dark`).
const PLACEHOLDER_PROFILE = {
  displayName: "Promise X",
  handle: "@promisex",
  bio: "Building things, sharing ideas and documenting the journey. ✦",
  postsCount: "128",
  followersCount: "12.8k",
  followingCount: "486",
} as const;

type ProfileTab = "posts" | "shots" | "likes";

/**
 * Profile screen (`src/app/(tabs)/profile.tsx`).
 * Implements `08 Profile` (light & dark).
 * Defaults to the device's system appearance via `RootNavigator`, and tapping
 * the top-right settings icon toggles light/dark theme in memory for preview.
 */
export default function ProfileScreen() {
  const { theme, toggleMode } = useVastoTheme();
  const [activeTab, setActiveTab] = useState<ProfileTab>("posts");

  return (
    <SafeAreaView
      edges={["top"]}
      className="flex-1 bg-vasto-bg dark:bg-vasto-bgDark"
    >
      <ScrollView
        contentContainerClassName="px-4 pt-1.5 pb-6"
        showsVerticalScrollIndicator={false}
      >
        {/* Top header */}
        <View className="mb-[18px] flex-row items-center justify-between">
          <Text className="text-[24px] font-extrabold tracking-[-0.5px] text-vasto-text dark:text-vasto-textDark">
            Profile
          </Text>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Toggle light or dark theme"
            hitSlop={8}
            onPress={toggleMode}
          >
            <VastoIcon name="settings" size={22} color={theme.colors.text} />
          </Pressable>
        </View>

        {/* Avatar & stats row — compact spacing scales cleanly down to 320px phones */}
        <View className="mb-[18px] flex-row items-center gap-4">
          <View className="h-[72px] w-[72px] rounded-full border-[2.5px] border-vasto-accent bg-vasto-primary" />

          <View className="flex-1 flex-row justify-between pr-1">
            <View className="items-start gap-0.5">
              <Text className="text-[16px] font-extrabold text-vasto-text dark:text-vasto-textDark">
                {PLACEHOLDER_PROFILE.postsCount}
              </Text>
              <Text className="text-[12px] text-vasto-textSecondary dark:text-vasto-textSecondaryDark">
                Posts
              </Text>
            </View>

            <View className="items-start gap-0.5">
              <Text className="text-[16px] font-extrabold text-vasto-text dark:text-vasto-textDark">
                {PLACEHOLDER_PROFILE.followersCount}
              </Text>
              <Text className="text-[12px] text-vasto-textSecondary dark:text-vasto-textSecondaryDark">
                Followers
              </Text>
            </View>

            <View className="items-start gap-0.5">
              <Text className="text-[16px] font-extrabold text-vasto-text dark:text-vasto-textDark">
                {PLACEHOLDER_PROFILE.followingCount}
              </Text>
              <Text className="text-[12px] text-vasto-textSecondary dark:text-vasto-textSecondaryDark">
                Following
              </Text>
            </View>
          </View>
        </View>

        {/* Display name, handle, and bio */}
        <View className="mb-5 gap-2">
          <Text className="text-[17px] font-extrabold text-vasto-text dark:text-vasto-textDark">
            {PLACEHOLDER_PROFILE.displayName}
          </Text>
          <Text className="text-[13px] font-semibold text-vasto-primary">
            {PLACEHOLDER_PROFILE.handle}
          </Text>
          <Text className="text-[13px] leading-[19px] text-vasto-textSecondary dark:text-vasto-textSecondaryDark">
            {PLACEHOLDER_PROFILE.bio}
          </Text>
        </View>

        {/* Edit profile & Share profile buttons */}
        <View className="mb-6 flex-row gap-2.5">
          <PrimaryButton
            label="Edit profile"
            variant="primary"
            onPress={() => {}}
            className="min-h-[46px] flex-1"
          />
          <PrimaryButton
            label="Share profile"
            variant="secondary"
            onPress={() => {}}
            className="min-h-[46px] flex-1"
          />
        </View>

        {/* Profile content tabs */}
        <View className="mb-[18px] flex-row items-center justify-around">
          <Pressable
            onPress={() => setActiveTab("posts")}
            className="flex-row items-center gap-1.5 py-1"
          >
            <VastoIcon
              name="image"
              size={15}
              color={
                activeTab === "posts"
                  ? theme.colors.primary
                  : theme.colors.textSecondary
              }
            />
            <Text
              className={`text-[13px] ${
                activeTab === "posts"
                  ? "font-bold text-vasto-primary"
                  : "font-medium text-vasto-textSecondary dark:text-vasto-textSecondaryDark"
              }`}
            >
              Posts
            </Text>
          </Pressable>

          <Pressable
            onPress={() => setActiveTab("shots")}
            className="flex-row items-center gap-1.5 py-1"
          >
            <VastoIcon
              name="play"
              size={15}
              color={
                activeTab === "shots"
                  ? theme.colors.primary
                  : theme.colors.textSecondary
              }
            />
            <Text
              className={`text-[13px] ${
                activeTab === "shots"
                  ? "font-bold text-vasto-primary"
                  : "font-medium text-vasto-textSecondary dark:text-vasto-textSecondaryDark"
              }`}
            >
              Shots
            </Text>
          </Pressable>

          <Pressable
            onPress={() => setActiveTab("likes")}
            className="flex-row items-center gap-1.5 py-1"
          >
            <VastoIcon
              name="heart"
              size={15}
              color={
                activeTab === "likes"
                  ? theme.colors.primary
                  : theme.colors.textSecondary
              }
            />
            <Text
              className={`text-[13px] ${
                activeTab === "likes"
                  ? "font-bold text-vasto-primary"
                  : "font-medium text-vasto-textSecondary dark:text-vasto-textSecondaryDark"
              }`}
            >
              Likes
            </Text>
          </Pressable>
        </View>

        {/* Explicit 2x3 literal tile grid (no array mapping) */}
        <View className="gap-2.5">
          <View className="flex-row gap-2.5">
            <View className="aspect-[0.9] flex-1 rounded-[14px] bg-[#EDF1F7] dark:bg-[#212D43]" />
            <View className="aspect-[0.9] flex-1 rounded-[14px] bg-vasto-secondary" />
            <View className="aspect-[0.9] flex-1 rounded-[14px] bg-vasto-accent" />
          </View>

          <View className="flex-row gap-2.5">
            <View className="aspect-[0.9] flex-1 rounded-[14px] bg-vasto-secondary" />
            <View className="aspect-[0.9] flex-1 rounded-[14px] bg-vasto-accent" />
            <View className="aspect-[0.9] flex-1 rounded-[14px] bg-[#EDF1F7] dark:bg-[#212D43]" />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
