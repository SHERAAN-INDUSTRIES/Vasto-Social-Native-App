import React, { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { VastoIcon, useVastoTheme } from "@/assets/VastoAssets/src";
import { CommentsSheetModal } from "@/components/CommentsSheetModal";

// Local static placeholder data for Vasto Shots (`05 Vasto Shots`).
const PLACEHOLDER_SHOT = {
  title: "SHOT",
  subtitle: "A moment in motion",
  creatorHandle: "@jaycreates",
  caption: "Golden hour in the city ✨",
  likesCount: "18.2k",
  commentsCount: 824,
} as const;

type ShotsFeedFilter = "following" | "forYou";

/**
 * Vasto Shots screen (`src/app/(tabs)/shots.tsx`).
 * Implements `05 Vasto Shots` (light & dark) and opens `CommentsSheetModal`
 * for `05_Comments_Sheet_Shots`.
 */
export default function ShotsScreen() {
  const { theme } = useVastoTheme();

  // Local UI-only state for feed switch, follow button, like toggle, and comments sheet.
  const [feedFilter, setFeedFilter] = useState<ShotsFeedFilter>("forYou");
  const [isFollowing, setIsFollowing] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [commentsOpen, setCommentsOpen] = useState(false);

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
        <View className="mb-4 flex-row items-center justify-between">
          <Text className="text-[24px] font-extrabold tracking-[-0.5px] text-vasto-text dark:text-vasto-textDark">
            Shots
          </Text>

          <View className="flex-row items-center gap-4">
            <Pressable onPress={() => setFeedFilter("following")}>
              <Text
                className={`text-[14px] text-vasto-primary ${
                  feedFilter === "following"
                    ? "font-bold opacity-100"
                    : "font-semibold opacity-70"
                }`}
              >
                Following
              </Text>
            </Pressable>

            <Pressable onPress={() => setFeedFilter("forYou")}>
              <Text
                className={`text-[14px] text-vasto-primary ${
                  feedFilter === "forYou"
                    ? "font-bold opacity-100"
                    : "font-semibold opacity-70"
                }`}
              >
                For you
              </Text>
            </Pressable>
          </View>
        </View>

        {/* Video Card */}
        <View className={"relative w-full justify-end "}>
          {/* Creator row + Follow CTA */}
          <View className="mb-3.5 flex-row items-center justify-between gap-3 absolute z-10 p-2">
            <View className="flex-1 flex-row items-center gap-3">
              <View className="h-[38px] w-[38px] rounded-full bg-vasto-primary" />
              <View className="flex-1">
                <Text className="text-[14px] font-bold text-vasto-text dark:text-vasto-textDark">
                  {PLACEHOLDER_SHOT.creatorHandle}
                </Text>
                <Text className="mt-0.5 text-[12px] text-vasto-textSecondary dark:text-vasto-textSecondaryDark">
                  {PLACEHOLDER_SHOT.caption}
                </Text>
              </View>
            </View>

            <Pressable
              accessibilityRole="button"
              onPress={() => setIsFollowing((prev) => !prev)}
            >
              <Text className="text-[14px] font-bold text-vasto-primary">
                {isFollowing ? "Following" : "+ Follow"}
              </Text>
            </Pressable>
          </View>

          {/* Vertical shot stage card — fluid aspect ratio scales on small phones */}
          <View className="aspect-[3/4]  w-full items-center justify-end rounded-[20px] bg-[#EDF1F7] dark:bg-[#212D43] px-5 py-6">
            <View className="aspect-square w-[72%] max-w-[242px] rounded-full bg-[#AAE5EE] dark:bg-[#346675]" />
            <View className="-mt-1.5 aspect-square w-[47%] max-w-[158px] rounded-full bg-[#B8B4F4] dark:bg-[#4E5086]" />

            <View className="-mt-2 items-center gap-1">
              <Text className="text-[28px] font-black tracking-[-0.6px] text-vasto-text dark:text-vasto-textDark">
                {PLACEHOLDER_SHOT.title}
              </Text>
              <Text className="text-[13px] text-vasto-textSecondary dark:text-vasto-textSecondaryDark">
                {PLACEHOLDER_SHOT.subtitle}
              </Text>
            </View>
          </View>
          {/* Engagement bar */}
        
        </View>    
        <View className="flex-row items-center gap-6 p-2">
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Like shot"
            onPress={() => setIsLiked((prev) => !prev)}
            className="flex-row items-center gap-1.5"
          >
            <VastoIcon
              name="heart"
              size={20}
              color={isLiked ? theme.colors.like : theme.colors.text}
            />
            <Text className="text-[14px] font-semibold text-vasto-text dark:text-vasto-textDark">
              {PLACEHOLDER_SHOT.likesCount}
            </Text>
          </Pressable>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Open shot comments"
            onPress={() => setCommentsOpen(true)}
            className="flex-row items-center gap-1.5"
          >
            <VastoIcon name="message" size={20} color={theme.colors.text} />
            <Text className="text-[14px] font-semibold text-vasto-text dark:text-vasto-textDark">
              {PLACEHOLDER_SHOT.commentsCount}
            </Text>
          </Pressable>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Share shot"
            className="flex-row items-center gap-1.5"
          >
            <VastoIcon name="share" size={18} color={theme.colors.text} />
            <Text className="text-[14px] font-semibold text-vasto-text dark:text-vasto-textDark">
              Share
            </Text>
          </Pressable>
        </View>

        
      </ScrollView>

      {/* Shots comments sheet (`05_Comments_Sheet_Shots`) */}
      <CommentsSheetModal
        visible={commentsOpen}
        onClose={() => setCommentsOpen(false)}
        commentCount={PLACEHOLDER_SHOT.commentsCount}
      />
    </SafeAreaView>
  );
}
