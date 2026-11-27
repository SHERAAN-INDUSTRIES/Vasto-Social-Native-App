import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { VastoIcon, useVastoTheme } from "@/assets/VastoAssets/src";

// Local placeholder comment copy matching `02_Comments_Sheet_Home` and `05_Comments_Sheet_Shots`.
// Replace these literal blocks when wiring real backend comments later.
const PLACEHOLDER_COMMENTS = {
  c1: {
    username: "jaycreates",
    timeAgo: "1h",
    body: "This is exactly what I needed today. Thank you for sharing it.",
    likes: 12,
  },
  c2: {
    username: "nia.o",
    timeAgo: "58m",
    body: "Where was this taken? The light is unreal.",
    likes: 4,
  },
  c3: {
    username: "leo_m",
    timeAgo: "31m",
    body: "Saving this for my next Sunday reset.",
  },
  c4: {
    username: "design.circle",
    timeAgo: "24m",
    body: "Love the quiet energy here. Would you share the palette?",
    likes: 7,
  },
  c5: {
    username: "wanjiru",
    timeAgo: "12m",
    body: "Slow down and enjoy the view. Needed that reminder.",
    likes: 2,
  },
  c6: {
    username: "tech.builders",
    timeAgo: "4m",
    body: "Beautiful. Featuring this in our weekly community digest.",
  },
} as const;

type CommentsSheetModalProps = {
  /** Controls whether the bottom sheet modal is open. */
  visible: boolean;
  /** Closes the modal when tapping the backdrop or close button. */
  onClose: () => void;
  /** Header count displayed next to "Comments" (e.g., 186, 824, or 0 for empty state). */
  commentCount: number;
  /** Switches between populated comments and the empty state (`04_Comments_Empty_State`). */
  isEmpty?: boolean;
};

/**
 * Reusable comments bottom sheet modal implementing:
 * - Populated state (`02_Comments_Sheet_Home`, `05_Comments_Sheet_Shots`)
 * - Reply banner & keyboard-aware input (`03_Comments_Sheet_Typing_Keyboard`)
 * - Empty state (`04_Comments_Empty_State`)
 * - Light & dark modes
 */
export function CommentsSheetModal({
  visible,
  onClose,
  commentCount,
  isEmpty = false,
}: CommentsSheetModalProps) {
  const { theme } = useVastoTheme();
  const insets = useSafeAreaInsets();

  // Local UI-only state for comment draft, active reply target, and sample like toggles.
  const [draft, setDraft] = useState("");
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [likedNia, setLikedNia] = useState(true);
  const [likedJay, setLikedJay] = useState(false);

  const handleStartReply = (username: string) => {
    setReplyingTo(username);
    if (!draft.startsWith(`@${username}`)) {
      setDraft(`@${username} `);
    }
  };

  const handleSendStub = () => {
    // UI-only placeholder action: clears the local composer without making network requests.
    setDraft("");
    setReplyingTo(null);
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View className="flex-1 justify-end bg-vasto-overlay dark:bg-vasto-overlayDark">
        {/* Tapping above the sheet dismisses it */}
        <Pressable className="flex-1" onPress={onClose} />

        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          className="max-h-[85%]"
        >
          <View
            className="rounded-t-[28px] bg-vasto-surface dark:bg-vasto-surfaceDark pt-2.5"
            // TODO(nativewind): dynamic — bottom safe-area inset varies by device
            style={{ paddingBottom: Math.max(insets.bottom, 12) }}
          >
            {/* Top drag indicator */}
            <View className="mb-3 h-1 w-[38px] self-center rounded-full bg-vasto-sheetHandle dark:bg-vasto-sheetHandleDark" />

            {/* Header */}
            <View className="flex-row items-center justify-between px-4 sm:px-5 pb-3">
              <Text className="text-[17px] font-bold text-vasto-text dark:text-vasto-textDark">
                Comments ({isEmpty ? 0 : commentCount})
              </Text>

              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Close comments"
                onPress={onClose}
                className="h-[30px] w-[30px] items-center justify-center rounded-full bg-vasto-surfaceSoft dark:bg-vasto-surfaceSoftDark"
              >
                <VastoIcon name="close" size={16} color={theme.colors.text} />
              </Pressable>
            </View>

            {/* Body: Empty state OR literal comment rows */}
            {isEmpty ? (
              <View className="min-h-[260px] sm:min-h-[300px] items-center justify-center gap-2 px-6">
                <View className="mb-1.5 h-14 w-14 items-center justify-center rounded-[20px] bg-vasto-surfaceSoft dark:bg-vasto-surfaceSoftDark">
                  <VastoIcon
                    name="message"
                    size={26}
                    color={theme.colors.primary}
                  />
                </View>
                <Text className="text-[15px] font-bold text-vasto-text dark:text-vasto-textDark">
                  No comments yet
                </Text>
                <Text className="text-center text-[13px] text-vasto-textSecondary dark:text-vasto-textSecondaryDark">
                  Start the conversation.
                </Text>
              </View>
            ) : (
              <ScrollView
                className="max-h-[360px] sm:max-h-[420px]"
                contentContainerClassName="px-4 sm:px-5 pb-4 gap-[18px]"
                showsVerticalScrollIndicator={false}
              >
                {/* Comment 1 */}
                <View className="flex-row items-start gap-3">
                  <View className="mt-0.5 h-[34px] w-[34px] rounded-full bg-vasto-accent" />
                  <View className="flex-1 gap-1">
                    <View className="flex-row items-center gap-1.5">
                      <Text className="text-[13px] font-bold text-vasto-text dark:text-vasto-textDark">
                        {PLACEHOLDER_COMMENTS.c1.username}
                      </Text>
                      <Text className="text-[12px] text-vasto-textMuted dark:text-vasto-textMutedDark">
                        {PLACEHOLDER_COMMENTS.c1.timeAgo}
                      </Text>
                    </View>
                    <Text className="text-[13px] leading-[19px] text-vasto-text dark:text-vasto-textDark">
                      {PLACEHOLDER_COMMENTS.c1.body}
                    </Text>
                    <Pressable
                      onPress={() =>
                        handleStartReply(PLACEHOLDER_COMMENTS.c1.username)
                      }
                    >
                      <Text className="mt-0.5 text-[12px] font-semibold text-vasto-textSecondary dark:text-vasto-textSecondaryDark">
                        Reply
                      </Text>
                    </Pressable>
                  </View>
                  <Pressable
                    onPress={() => setLikedJay((prev) => !prev)}
                    className="min-w-[24px] items-center gap-0.5 pt-1"
                  >
                    <VastoIcon
                      name="heart"
                      size={16}
                      color={
                        likedJay ? theme.colors.like : theme.colors.textMuted
                      }
                    />
                    <Text className="text-[11px] text-vasto-textMuted dark:text-vasto-textMutedDark">
                      {likedJay
                        ? PLACEHOLDER_COMMENTS.c1.likes + 1
                        : PLACEHOLDER_COMMENTS.c1.likes}
                    </Text>
                  </Pressable>
                </View>

                {/* Comment 2 */}
                <View className="flex-row items-start gap-3">
                  <View className="mt-0.5 h-[34px] w-[34px] rounded-full bg-vasto-primary" />
                  <View className="flex-1 gap-1">
                    <View className="flex-row items-center gap-1.5">
                      <Text className="text-[13px] font-bold text-vasto-text dark:text-vasto-textDark">
                        {PLACEHOLDER_COMMENTS.c2.username}
                      </Text>
                      <Text className="text-[12px] text-vasto-textMuted dark:text-vasto-textMutedDark">
                        {PLACEHOLDER_COMMENTS.c2.timeAgo}
                      </Text>
                    </View>
                    <Text className="text-[13px] leading-[19px] text-vasto-text dark:text-vasto-textDark">
                      {PLACEHOLDER_COMMENTS.c2.body}
                    </Text>
                    <Pressable
                      onPress={() =>
                        handleStartReply(PLACEHOLDER_COMMENTS.c2.username)
                      }
                    >
                      <Text className="mt-0.5 text-[12px] font-semibold text-vasto-textSecondary dark:text-vasto-textSecondaryDark">
                        Reply
                      </Text>
                    </Pressable>
                  </View>
                  <Pressable
                    onPress={() => setLikedNia((prev) => !prev)}
                    className="min-w-[24px] items-center gap-0.5 pt-1"
                  >
                    <VastoIcon
                      name="heart"
                      size={16}
                      color={
                        likedNia ? theme.colors.like : theme.colors.textMuted
                      }
                    />
                    <Text className="text-[11px] text-vasto-textMuted dark:text-vasto-textMutedDark">
                      {likedNia
                        ? PLACEHOLDER_COMMENTS.c2.likes
                        : PLACEHOLDER_COMMENTS.c2.likes - 1}
                    </Text>
                  </Pressable>
                </View>

                {/* Comment 3 */}
                <View className="flex-row items-start gap-3">
                  <View className="mt-0.5 h-[34px] w-[34px] rounded-full bg-vasto-secondary" />
                  <View className="flex-1 gap-1">
                    <View className="flex-row items-center gap-1.5">
                      <Text className="text-[13px] font-bold text-vasto-text dark:text-vasto-textDark">
                        {PLACEHOLDER_COMMENTS.c3.username}
                      </Text>
                      <Text className="text-[12px] text-vasto-textMuted dark:text-vasto-textMutedDark">
                        {PLACEHOLDER_COMMENTS.c3.timeAgo}
                      </Text>
                    </View>
                    <Text className="text-[13px] leading-[19px] text-vasto-text dark:text-vasto-textDark">
                      {PLACEHOLDER_COMMENTS.c3.body}
                    </Text>
                    <Pressable
                      onPress={() =>
                        handleStartReply(PLACEHOLDER_COMMENTS.c3.username)
                      }
                    >
                      <Text className="mt-0.5 text-[12px] font-semibold text-vasto-textSecondary dark:text-vasto-textSecondaryDark">
                        Reply
                      </Text>
                    </Pressable>
                  </View>
                  <View className="min-w-[24px] items-center gap-0.5 pt-1">
                    <VastoIcon
                      name="heart"
                      size={16}
                      color={theme.colors.textMuted}
                    />
                  </View>
                </View>

                {/* Comment 4 */}
                <View className="flex-row items-start gap-3">
                  <View className="mt-0.5 h-[34px] w-[34px] rounded-full bg-vasto-primary" />
                  <View className="flex-1 gap-1">
                    <View className="flex-row items-center gap-1.5">
                      <Text className="text-[13px] font-bold text-vasto-text dark:text-vasto-textDark">
                        {PLACEHOLDER_COMMENTS.c4.username}
                      </Text>
                      <Text className="text-[12px] text-vasto-textMuted dark:text-vasto-textMutedDark">
                        {PLACEHOLDER_COMMENTS.c4.timeAgo}
                      </Text>
                    </View>
                    <Text className="text-[13px] leading-[19px] text-vasto-text dark:text-vasto-textDark">
                      {PLACEHOLDER_COMMENTS.c4.body}
                    </Text>
                    <Pressable
                      onPress={() =>
                        handleStartReply(PLACEHOLDER_COMMENTS.c4.username)
                      }
                    >
                      <Text className="mt-0.5 text-[12px] font-semibold text-vasto-textSecondary dark:text-vasto-textSecondaryDark">
                        Reply
                      </Text>
                    </Pressable>
                  </View>
                  <View className="min-w-[24px] items-center gap-0.5 pt-1">
                    <VastoIcon
                      name="heart"
                      size={16}
                      color={theme.colors.textMuted}
                    />
                    <Text className="text-[11px] text-vasto-textMuted dark:text-vasto-textMutedDark">
                      {PLACEHOLDER_COMMENTS.c4.likes}
                    </Text>
                  </View>
                </View>

                {/* Comment 5 */}
                <View className="flex-row items-start gap-3">
                  <View className="mt-0.5 h-[34px] w-[34px] rounded-full bg-vasto-accent" />
                  <View className="flex-1 gap-1">
                    <View className="flex-row items-center gap-1.5">
                      <Text className="text-[13px] font-bold text-vasto-text dark:text-vasto-textDark">
                        {PLACEHOLDER_COMMENTS.c5.username}
                      </Text>
                      <Text className="text-[12px] text-vasto-textMuted dark:text-vasto-textMutedDark">
                        {PLACEHOLDER_COMMENTS.c5.timeAgo}
                      </Text>
                    </View>
                    <Text className="text-[13px] leading-[19px] text-vasto-text dark:text-vasto-textDark">
                      {PLACEHOLDER_COMMENTS.c5.body}
                    </Text>
                    <Pressable
                      onPress={() =>
                        handleStartReply(PLACEHOLDER_COMMENTS.c5.username)
                      }
                    >
                      <Text className="mt-0.5 text-[12px] font-semibold text-vasto-textSecondary dark:text-vasto-textSecondaryDark">
                        Reply
                      </Text>
                    </Pressable>
                  </View>
                  <View className="min-w-[24px] items-center gap-0.5 pt-1">
                    <VastoIcon
                      name="heart"
                      size={16}
                      color={theme.colors.textMuted}
                    />
                    <Text className="text-[11px] text-vasto-textMuted dark:text-vasto-textMutedDark">
                      {PLACEHOLDER_COMMENTS.c5.likes}
                    </Text>
                  </View>
                </View>

                {/* Comment 6 */}
                <View className="flex-row items-start gap-3">
                  <View className="mt-0.5 h-[34px] w-[34px] rounded-full bg-vasto-secondary" />
                  <View className="flex-1 gap-1">
                    <View className="flex-row items-center gap-1.5">
                      <Text className="text-[13px] font-bold text-vasto-text dark:text-vasto-textDark">
                        {PLACEHOLDER_COMMENTS.c6.username}
                      </Text>
                      <Text className="text-[12px] text-vasto-textMuted dark:text-vasto-textMutedDark">
                        {PLACEHOLDER_COMMENTS.c6.timeAgo}
                      </Text>
                    </View>
                    <Text className="text-[13px] leading-[19px] text-vasto-text dark:text-vasto-textDark">
                      {PLACEHOLDER_COMMENTS.c6.body}
                    </Text>
                    <Pressable
                      onPress={() =>
                        handleStartReply(PLACEHOLDER_COMMENTS.c6.username)
                      }
                    >
                      <Text className="mt-0.5 text-[12px] font-semibold text-vasto-textSecondary dark:text-vasto-textSecondaryDark">
                        Reply
                      </Text>
                    </Pressable>
                  </View>
                  <View className="min-w-[24px] items-center gap-0.5 pt-1">
                    <VastoIcon
                      name="heart"
                      size={16}
                      color={theme.colors.textMuted}
                    />
                  </View>
                </View>
              </ScrollView>
            )}

            {/* Reply banner shown when user taps "Reply" (`03_Comments_Sheet_Typing_Keyboard`) */}
            {replyingTo ? (
              <View className="flex-row items-center justify-between border-t border-vasto-border dark:border-vasto-borderDark bg-vasto-surfaceSoft dark:bg-vasto-surfaceSoftDark px-5 py-2">
                <Text className="text-[12px] text-vasto-textSecondary dark:text-vasto-textSecondaryDark">
                  Replying to{" "}
                  <Text className="font-bold text-vasto-text dark:text-vasto-textDark">
                    {replyingTo}
                  </Text>
                </Text>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="Cancel reply"
                  onPress={() => setReplyingTo(null)}
                >
                  <VastoIcon
                    name="close"
                    size={15}
                    color={theme.colors.textSecondary}
                  />
                </Pressable>
              </View>
            ) : null}

            {/* Bottom composer bar */}
            <View className="border-t border-vasto-border dark:border-vasto-borderDark px-4 pt-2.5">
              <View
                className={`flex-row items-center rounded-full border-[1.2px] bg-white dark:bg-[#172237] pl-4 pr-1.5 py-1.5 ${
                  draft.trim().length > 0
                    ? "border-vasto-primary"
                    : "border-vasto-border dark:border-vasto-borderDark"
                }`}
              >
                <TextInput
                  value={draft}
                  onChangeText={setDraft}
                  placeholder="Add a comment..."
                  placeholderTextColor={theme.colors.textMuted}
                  className="flex-1 py-1.5 text-[13px] text-vasto-text dark:text-vasto-textDark"
                />
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="Send comment"
                  onPress={handleSendStub}
                  className={`h-8 w-8 items-center justify-center rounded-full ${
                    draft.trim().length > 0
                      ? "bg-vasto-primary"
                      : "bg-vasto-surfaceSoft dark:bg-vasto-surfaceSoftDark"
                  }`}
                >
                  <VastoIcon
                    name="arrow-up"
                    size={16}
                    color={
                      draft.trim().length > 0
                        ? "#FFFFFF"
                        : theme.colors.textSecondary
                    }
                  />
                </Pressable>
              </View>
            </View>
          </View>
        </KeyboardAvoidingView>
      </View>
    </Modal>
  );
}
