import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { useVastoTheme } from "@/assets/VastoAssets/src";
import { PrimaryButton } from "@/components/PrimaryButton";

type StudioBackgroundKey = "blue" | "cyan" | "violet" | "neutral";
type StudioTypographyKey = "modern" | "serif" | "bold";

const DEFAULT_QUOTE = "Make space for what moves you";

/**
 * Text Studio / Create screen (`src/app/(tabs)/create.tsx`).
 * Implements `06 Text Studio` (light & dark):
 * - Header with "Create" and "Drafts"
 * - Editable quote card preview
 * - 4 explicit background color swatches
 * - 3 explicit typography style pills (`Aa Modern`, `Aa Serif`, `Aa Bold`)
 */
export default function CreateScreen() {
  const { theme } = useVastoTheme();

  // Local UI-only state for the quote text, selected background swatch, and font style.
  const [quoteText, setQuoteText] = useState(DEFAULT_QUOTE);
  const [selectedBg, setSelectedBg] = useState<StudioBackgroundKey>("violet");
  const [selectedTypography, setSelectedTypography] =
    useState<StudioTypographyKey>("modern");

  const canvasBgClass =
    selectedBg === "blue"
      ? "bg-vasto-primary"
      : selectedBg === "cyan"
        ? "bg-vasto-accent"
        : selectedBg === "violet"
          ? "bg-vasto-secondary"
          : "bg-vasto-surfaceSoft dark:bg-[#212D43]";

  const canvasTextClass =
    selectedBg === "neutral"
      ? "text-vasto-text dark:text-vasto-textDark"
      : "text-white";

  const canvasSubTextClass =
    selectedBg === "neutral"
      ? "text-vasto-textSecondary dark:text-vasto-textSecondaryDark"
      : "text-white/90";

  const placeholderColor =
    selectedBg === "neutral"
      ? theme.colors.textSecondary
      : "rgba(255, 255, 255, 0.85)";

  const quoteTypographyClass =
    selectedTypography === "serif"
      ? "font-bold ios:font-[Georgia] android:font-serif web:font-serif"
      : selectedTypography === "bold"
        ? "font-black"
        : "font-bold";

  return (
    <SafeAreaView
      edges={["top"]}
      className="flex-1 bg-vasto-bg dark:bg-vasto-bgDark"
    >
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          contentContainerClassName="px-4 pt-1.5 pb-6"
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View className="mb-3.5 flex-row items-center justify-between">
            <Text className="text-[24px] font-extrabold tracking-[-0.5px] text-vasto-text dark:text-vasto-textDark">
              Create
            </Text>

            <Pressable accessibilityRole="button" onPress={() => {}}>
              <Text className="text-[14px] font-bold text-vasto-primary">
                Drafts
              </Text>
            </Pressable>
          </View>

          <Text className="mb-[18px] text-[15px] text-vasto-textSecondary dark:text-vasto-textSecondaryDark">
            Say it your way.
          </Text>

          {/* Editable quote card canvas — aspect ratio scales nicely on smaller phones */}
          <View
            className={`mb-[22px] aspect-square max-h-[315px] w-full items-center justify-center gap-2.5 rounded-[28px] px-5 py-7 ${canvasBgClass}`}
          >
            <TextInput
              value={quoteText}
              onChangeText={setQuoteText}
              multiline
              textAlign="center"
              placeholder="Write something..."
              placeholderTextColor={placeholderColor}
              className={`w-full text-center text-[22px] leading-[30px] tracking-[-0.4px] ${canvasTextClass} ${quoteTypographyClass}`}
            />

            <Text
              className={`text-[11px] font-bold tracking-[0.8px] ${canvasSubTextClass}`}
            >
              — VASTO THOUGHTS
            </Text>
          </View>

          {/* Background swatches — 4 explicit pressables (no array mapping) */}
          <Text className="mb-2.5 text-[14px] font-bold text-vasto-text dark:text-vasto-textDark">
            Backgrounds
          </Text>

          <View className="mb-5 flex-row items-center gap-2.5">
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Blue background"
              onPress={() => setSelectedBg("blue")}
              className={`h-12 flex-1 rounded-[14px] border-2 bg-vasto-primary ${
                selectedBg === "blue"
                  ? "border-vasto-text dark:border-vasto-textDark"
                  : "border-transparent"
              }`}
            />

            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Cyan background"
              onPress={() => setSelectedBg("cyan")}
              className={`h-12 flex-1 rounded-[14px] border-2 bg-vasto-accent ${
                selectedBg === "cyan"
                  ? "border-vasto-text dark:border-vasto-textDark"
                  : "border-transparent"
              }`}
            />

            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Violet background"
              onPress={() => setSelectedBg("violet")}
              className={`h-12 flex-1 rounded-[14px] border-2 bg-vasto-secondary ${
                selectedBg === "violet"
                  ? "border-vasto-text dark:border-vasto-textDark"
                  : "border-transparent"
              }`}
            />

            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Neutral soft background"
              onPress={() => setSelectedBg("neutral")}
              className={`h-12 flex-1 rounded-[14px] border-2 bg-vasto-surfaceSoft dark:bg-[#212D43] ${
                selectedBg === "neutral"
                  ? "border-vasto-primary"
                  : "border-vasto-border dark:border-vasto-borderDark"
              }`}
            />
          </View>

          {/* Typography options — 3 explicit pills, wraps cleanly on narrow screens */}
          <Text className="mb-2.5 text-[14px] font-bold text-vasto-text dark:text-vasto-textDark">
            Typography
          </Text>

          <View className="mb-6 flex-row flex-wrap items-center gap-2.5">
            <Pressable
              accessibilityRole="button"
              onPress={() => setSelectedTypography("modern")}
              className={`rounded-full border-[1.5px] px-3.5 py-2.5 ${
                selectedTypography === "modern"
                  ? "border-vasto-primary bg-vasto-primarySoft dark:bg-vasto-tabActiveDark"
                  : "border-transparent bg-vasto-surfaceSoft dark:bg-vasto-surfaceSoftDark"
              }`}
            >
              <Text
                className={`text-[13px] font-semibold ${
                  selectedTypography === "modern"
                    ? "text-vasto-primary"
                    : "text-vasto-text dark:text-vasto-textDark"
                }`}
              >
                Aa Modern
              </Text>
            </Pressable>

            <Pressable
              accessibilityRole="button"
              onPress={() => setSelectedTypography("serif")}
              className={`rounded-full border-[1.5px] px-3.5 py-2.5 ${
                selectedTypography === "serif"
                  ? "border-vasto-primary bg-vasto-primarySoft dark:bg-vasto-tabActiveDark"
                  : "border-transparent bg-vasto-surfaceSoft dark:bg-vasto-surfaceSoftDark"
              }`}
            >
              <Text
                className={`text-[13px] font-semibold ios:font-[Georgia] android:font-serif web:font-serif ${
                  selectedTypography === "serif"
                    ? "text-vasto-primary"
                    : "text-vasto-text dark:text-vasto-textDark"
                }`}
              >
                Aa Serif
              </Text>
            </Pressable>

            <Pressable
              accessibilityRole="button"
              onPress={() => setSelectedTypography("bold")}
              className={`rounded-full border-[1.5px] px-3.5 py-2.5 ${
                selectedTypography === "bold"
                  ? "border-vasto-primary bg-vasto-primarySoft dark:bg-vasto-tabActiveDark"
                  : "border-transparent bg-vasto-surfaceSoft dark:bg-vasto-surfaceSoftDark"
              }`}
            >
              <Text
                className={`text-[13px] font-extrabold ${
                  selectedTypography === "bold"
                    ? "text-vasto-primary"
                    : "text-vasto-text dark:text-vasto-textDark"
                }`}
              >
                Aa Bold
              </Text>
            </Pressable>
          </View>

          {/* Publish action button -> navigates back to Home Feed preview */}
          <PrimaryButton
            label="Share to feed"
            onPress={() => router.navigate("/(tabs)/home")}
            className="mt-0.5"
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
