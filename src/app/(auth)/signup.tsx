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

// Static copy for Sign Up (`03 Sign Up`).
const SIGN_UP_COPY = {
  title: "Create your account",
  subtitle: "A few details and you’re in.",
  fullNameLabel: "Full name",
  fullNamePlaceholder: "Your name",
  usernameLabel: "Username",
  usernamePlaceholder: "Choose a unique username",
  emailLabel: "Email address",
  emailPlaceholder: "you@example.com",
  passwordLabel: "Password",
  passwordPlaceholder: "At least 8 characters",
  terms: "I agree to the Terms of Service and Privacy Policy",
  submit: "Create account",
  footerPrompt: "Already part of Vasto?",
  footerLink: "Sign in",
  privacyNote: "Your profile starts private until you choose to share.",
} as const;

/**
 * Sign Up screen (`src/app/(auth)/signup.tsx`).
 * Purely presentational form UI using local state only (no backend submission).
 */
export default function SignUpScreen() {
  const { theme } = useVastoTheme();

  // Local UI state for controlled form inputs and terms checkbox.
  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [agreedToTerms, setAgreedToTerms] = useState(false);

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
          <View className="mb-[22px] gap-1.5">
            <Text className="text-[28px] font-extrabold tracking-[-0.6px] text-vasto-text dark:text-vasto-textDark">
              {SIGN_UP_COPY.title}
            </Text>
            <Text className="text-[15px] leading-[21px] text-vasto-textSecondary dark:text-vasto-textSecondaryDark">
              {SIGN_UP_COPY.subtitle}
            </Text>
          </View>

          {/* Form fields */}
          <View className="gap-[15px]">
            <AuthTextField
              label={SIGN_UP_COPY.fullNameLabel}
              value={fullName}
              onChangeText={setFullName}
              placeholder={SIGN_UP_COPY.fullNamePlaceholder}
              autoCapitalize="words"
            />

            <AuthTextField
              label={SIGN_UP_COPY.usernameLabel}
              value={username}
              onChangeText={setUsername}
              placeholder={SIGN_UP_COPY.usernamePlaceholder}
            />

            <AuthTextField
              label={SIGN_UP_COPY.emailLabel}
              value={email}
              onChangeText={setEmail}
              placeholder={SIGN_UP_COPY.emailPlaceholder}
              keyboardType="email-address"
            />

            <AuthTextField
              label={SIGN_UP_COPY.passwordLabel}
              value={password}
              onChangeText={setPassword}
              placeholder={SIGN_UP_COPY.passwordPlaceholder}
              secureTextEntry
            />

            {/* Terms checkbox */}
            <Pressable
              accessibilityRole="checkbox"
              accessibilityState={{ checked: agreedToTerms }}
              onPress={() => setAgreedToTerms((prev) => !prev)}
              className="mt-0.5 flex-row items-center gap-2"
            >
              <View
                className={`h-4 w-4 items-center justify-center rounded-[4px] border-[1.4px] ${
                  agreedToTerms
                    ? "border-vasto-primary bg-vasto-primary"
                    : "border-vasto-borderStrong dark:border-vasto-borderStrongDark bg-transparent"
                }`}
              >
                {agreedToTerms ? (
                  <VastoIcon name="check" size={11} color="#FFFFFF" />
                ) : null}
              </View>
              <Text className="flex-1 text-[12px] leading-[17px] text-vasto-textSecondary dark:text-vasto-textSecondaryDark">
                {SIGN_UP_COPY.terms}
              </Text>
            </Pressable>
          </View>

          {/* Primary Create Account CTA -> navigates into the main tabs preview */}
          <PrimaryButton
            label={SIGN_UP_COPY.submit}
            onPress={() => router.replace("/(tabs)/home")}
            className="mt-6"
          />

          {/* Footer link to Sign In */}
          <View className="mt-[18px] flex-row flex-wrap items-center justify-center">
            <Text className="text-[13px] font-semibold text-vasto-primary">
              {SIGN_UP_COPY.footerPrompt}{" "}
            </Text>
            <Pressable
              accessibilityRole="link"
              onPress={() => router.push("/(auth)/signin")}
            >
              <Text className="text-[13px] font-bold text-vasto-primary">
                {SIGN_UP_COPY.footerLink}
              </Text>
            </Pressable>
          </View>

          <Text className="mt-3.5 text-center text-[12px] text-vasto-textMuted dark:text-vasto-textMutedDark">
            {SIGN_UP_COPY.privacyNote}
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
