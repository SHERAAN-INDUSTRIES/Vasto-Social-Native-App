import React, { useEffect } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withTiming,
} from "react-native-reanimated";
import { PrimaryButton } from "@/components/PrimaryButton";
import { VastoLogoMark } from "@/components/VastoLogoMark";

// Local static copy for the Welcome screen (`01 Welcome • Animated Home`).
const WELCOME_COPY = {
  headline: "Your world. Your people.\nYour Vasto.",
  subtitle:
    "Share moments, discover fresh ideas and find your communities — all in one place.",
  primaryCta: "Get started",
  signInPrompt: "Already have an account?",
  signInAction: "Sign in",
} as const;

/**
 * Welcome / Animated Home screen (`src/app/index.tsx`).
 * Implements `01 Welcome • Animated Home` (light & dark):
 * - Top-left Vasto brand mark
 * - Concentric breathing & gently drifting animated orb (fluid sizing for small phones)
 * - Staggered 450ms ease-out entrance for headline, subtitle, and CTAs
 */
export default function WelcomeScreen() {
  // Shared animation values for the breathing orb and staggered entrance.
  const orbDriftY = useSharedValue(0);
  const glowScale = useSharedValue(1);
  const heroOpacity = useSharedValue(0);
  const heroTranslateY = useSharedValue(18);
  const actionsOpacity = useSharedValue(0);
  const actionsTranslateY = useSharedValue(18);

  useEffect(() => {
    // Gentle continuous vertical drift for the central orb.
    orbDriftY.value = withRepeat(
      withTiming(-10, { duration: 2800, easing: Easing.inOut(Easing.sin) }),
      -1,
      true,
    );

    // Subtle breathing pulse on the outer concentric glow rings.
    glowScale.value = withRepeat(
      withTiming(1.06, { duration: 3200, easing: Easing.inOut(Easing.sin) }),
      -1,
      true,
    );

    // Sequenced fade-up entrance (450ms ease-out) for copy and actions.
    heroOpacity.value = withTiming(1, {
      duration: 450,
      easing: Easing.out(Easing.cubic),
    });
    heroTranslateY.value = withTiming(0, {
      duration: 450,
      easing: Easing.out(Easing.cubic),
    });

    actionsOpacity.value = withDelay(
      140,
      withTiming(1, { duration: 450, easing: Easing.out(Easing.cubic) }),
    );
    actionsTranslateY.value = withDelay(
      140,
      withTiming(0, { duration: 450, easing: Easing.out(Easing.cubic) }),
    );
  }, [
    actionsOpacity,
    actionsTranslateY,
    glowScale,
    heroOpacity,
    heroTranslateY,
    orbDriftY,
  ]);

  const orbDriftStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: orbDriftY.value }],
  }));

  const glowStyle = useAnimatedStyle(() => ({
    transform: [{ scale: glowScale.value }],
  }));

  const heroEntranceStyle = useAnimatedStyle(() => ({
    opacity: heroOpacity.value,
    transform: [{ translateY: heroTranslateY.value }],
  }));

  const actionsEntranceStyle = useAnimatedStyle(() => ({
    opacity: actionsOpacity.value,
    transform: [{ translateY: actionsTranslateY.value }],
  }));

  return (
    <SafeAreaView className="flex-1 bg-vasto-bg dark:bg-vasto-bgDark">
      <ScrollView
        contentContainerClassName="flex-grow justify-between px-5 pt-3 pb-6"
        showsVerticalScrollIndicator={false}
      >
        {/* Top-left brand mark */}
        <View className="items-start">
          <VastoLogoMark showWordmark badgeSize={42} />
        </View>

        {/* Center animated concentric orb — fluid percentage rings scale cleanly on small phones */}
        <View className="flex-1 items-center justify-center py-6">
          <Animated.View
            className="w-full items-center justify-center"
            // TODO(nativewind): dynamic — Reanimated shared value vertical drift transform
            style={orbDriftStyle}
          >
            <Animated.View
              className="aspect-square w-[74%] max-w-[288px] items-center justify-center rounded-full bg-[#EDF2FA] dark:bg-[#1B2538]"
              // TODO(nativewind): dynamic — Reanimated shared value breathing scale transform
              style={glowStyle}
            >
              <View className="aspect-square w-[76%] items-center justify-center rounded-full bg-[#C5D7F8] dark:bg-[#2D4160]">
                <View className="aspect-square w-[70%] items-center justify-center rounded-full bg-[#8E8CF4] dark:bg-[#615BA6]">
                  <View className="aspect-square w-[62%] items-center justify-center rounded-full bg-[#26C1D3] dark:bg-[#40C7D6]">
                    <Text className="text-[34px] font-extrabold text-white">
                      V
                    </Text>
                  </View>
                </View>
              </View>
            </Animated.View>
          </Animated.View>
        </View>

        {/* Bottom headline, subtitle, and auth navigation CTAs */}
        <View className="gap-6">
          <Animated.View
            className="items-center gap-3 px-1.5"
            // TODO(nativewind): dynamic — Reanimated 450ms fade-up entrance
            style={heroEntranceStyle}
          >
            <Text className="text-center text-[28px] leading-[34px] font-extrabold tracking-[-0.6px] text-vasto-text dark:text-vasto-textDark">
              {WELCOME_COPY.headline}
            </Text>
            <Text className="text-center text-[15px] leading-[22px] text-vasto-textSecondary dark:text-vasto-textSecondaryDark">
              {WELCOME_COPY.subtitle}
            </Text>
          </Animated.View>

          <Animated.View
            className="gap-3.5"
            // TODO(nativewind): dynamic — Reanimated delayed 450ms fade-up entrance
            style={actionsEntranceStyle}
          >
            <PrimaryButton
              label={WELCOME_COPY.primaryCta}
              onPress={() => router.push("/(auth)/signup")}
            />

            <View className="flex-row flex-wrap items-center justify-center">
              <Text className="text-[13px] font-semibold text-vasto-primary">
                {WELCOME_COPY.signInPrompt}{" "}
              </Text>
              <Pressable
                accessibilityRole="link"
                onPress={() => router.push("/(auth)/signin")}
              >
                <Text className="text-[13px] font-bold text-vasto-primary">
                  {WELCOME_COPY.signInAction}
                </Text>
              </Pressable>
            </View>
          </Animated.View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
