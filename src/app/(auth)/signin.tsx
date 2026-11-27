import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { VastoIcon, useVastoTheme } from "@/assets/VastoAssets/src";
import { AuthTextField } from "@/components/AuthTextField";
import { PrimaryButton } from "@/components/PrimaryButton";

// Static copy for Sign In (`02 Sign In` & `06_Sign_In_Focus_and_Pressed`).
const SIGN_IN_COPY = {
  title: "Welcome back",
  subtitle: "Sign in to continue your Vasto journey.",
  emailLabel: "Email or username",
  emailPlaceholder: "you@example.com",
  passwordLabel: "Password",
  passwordPlaceholder: "••••••••••",
  rememberMe: "Remember me",
  forgotPassword: "Forgot password?",
  submit: "Sign in",
  divider: "or continue with",
  google: "Google",
  apple: "Apple",
  footerPrompt: "New to Vasto?",
  footerLink: "Create an account",
} as const;

/**
 * Sign In screen (`src/app/(auth)/signin.tsx`).
 * Purely presentational UI with local component state only (no network/auth logic).
 */
export default function SignInScreen() {
  const { theme } = useVastoTheme();

  // Local UI state for controlled inputs and checkbox toggle.
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/");
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-vasto-bg dark:bg-vasto-bgDark">
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          contentContainerClassName="flex-grow px-5 pt-2.5 pb-7"
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Top back arrow */}
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Go back"
            hitSlop={10}
            onPress={handleBack}
            className="mb-4 self-start py-2"
          >
            <VastoIcon name="arrow-left" size={22} color={theme.colors.text} />
          </Pressable>

          {/* Screen heading */}
          <View className="mb-6 gap-1.5">
            <Text className="text-[28px] font-extrabold tracking-[-0.6px] text-vasto-text dark:text-vasto-textDark">
              {SIGN_IN_COPY.title}
            </Text>
            <Text className="text-[15px] leading-[21px] text-vasto-textSecondary dark:text-vasto-textSecondaryDark">
              {SIGN_IN_COPY.subtitle}
            </Text>
          </View>

          {/* Form inputs */}
          <View className="gap-4">
            <AuthTextField
              label={SIGN_IN_COPY.emailLabel}
              value={identifier}
              onChangeText={setIdentifier}
              placeholder={SIGN_IN_COPY.emailPlaceholder}
              keyboardType="email-address"
            />

            <AuthTextField
              label={SIGN_IN_COPY.passwordLabel}
              value={password}
              onChangeText={setPassword}
              placeholder={SIGN_IN_COPY.passwordPlaceholder}
              secureTextEntry
            />

            {/* Remember me checkbox + Forgot password link */}
            <View className="mt-0.5 flex-row flex-wrap items-center justify-between gap-2">
              <Pressable
                accessibilityRole="checkbox"
                accessibilityState={{ checked: rememberMe }}
                onPress={() => setRememberMe((prev) => !prev)}
                className="flex-row items-center gap-2"
              >
                <View
                  className={`h-4 w-4 items-center justify-center rounded-[4px] border-[1.4px] ${
                    rememberMe
                      ? "border-vasto-primary bg-vasto-primary"
                      : "border-vasto-borderStrong dark:border-vasto-borderStrongDark bg-transparent"
                  }`}
                >
                  {rememberMe ? (
                    <VastoIcon name="check" size={11} color="#FFFFFF" />
                  ) : null}
                </View>
                <Text className="text-[13px] text-vasto-textSecondary dark:text-vasto-textSecondaryDark">
                  {SIGN_IN_COPY.rememberMe}
                </Text>
              </Pressable>

              <Pressable accessibilityRole="link" onPress={() => {}}>
                <Text className="text-[13px] font-semibold text-vasto-primary">
                  {SIGN_IN_COPY.forgotPassword}
                </Text>
              </Pressable>
            </View>
          </View>

          {/* Primary Sign In CTA -> navigates into the main tabs preview */}
          <PrimaryButton
            label={SIGN_IN_COPY.submit}
            onPress={() => router.replace("/(tabs)/home")}
            className="mt-6"
          />

          {/* Social divider */}
          <View className="my-5 flex-row items-center gap-3">
            <View className="h-[1px] flex-1 bg-vasto-border dark:bg-vasto-borderDark" />
            <Text className="text-[12px] font-medium text-vasto-textMuted dark:text-vasto-textMutedDark">
              {SIGN_IN_COPY.divider}
            </Text>
            <View className="h-[1px] flex-1 bg-vasto-border dark:bg-vasto-borderDark" />
          </View>

          {/* Social provider buttons (UI-only placeholders) */}
          <View className="flex-row gap-3">
            <Pressable
              accessibilityRole="button"
              onPress={() => {}}
              className="min-h-[48px] flex-1 items-center justify-center rounded-[14px] border border-vasto-border dark:border-vasto-borderDark bg-vasto-surface dark:bg-vasto-surfaceDark active:opacity-80"
            >
              <Text className="text-[15px] font-bold text-vasto-text dark:text-vasto-textDark">
                {SIGN_IN_COPY.google}
              </Text>
            </Pressable>

            <Pressable
              accessibilityRole="button"
              onPress={() => {}}
              className="min-h-[48px] flex-1 items-center justify-center rounded-[14px] border border-vasto-border dark:border-vasto-borderDark bg-vasto-surface dark:bg-vasto-surfaceDark active:opacity-80"
            >
              <Text className="text-[15px] font-bold text-vasto-text dark:text-vasto-textDark">
                {SIGN_IN_COPY.apple}
              </Text>
            </Pressable>
          </View>

          {/* Footer link to Sign Up */}
          <View className="mt-[22px] flex-row flex-wrap items-center justify-center">
            <Text className="text-[13px] font-semibold text-vasto-primary">
              {SIGN_IN_COPY.footerPrompt}{" "}
            </Text>
            <Pressable
              accessibilityRole="link"
              onPress={() => router.push("/(auth)/signup")}
            >
              <Text className="text-[13px] font-bold text-vasto-primary">
                {SIGN_IN_COPY.footerLink}
              </Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
