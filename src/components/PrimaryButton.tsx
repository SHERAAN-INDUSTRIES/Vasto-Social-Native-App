import React from "react";
import { Pressable, StyleProp, Text, ViewStyle } from "react-native";

type PrimaryButtonProps = {
  /** Visible button text. */
  label: string;
  /** Callback triggered when the button is pressed. */
  onPress?: () => void;
  /** Visual style variant matching Vasto buttons (`primary` filled vs `secondary` soft). */
  variant?: "primary" | "secondary";
  /** Disables interaction and softens opacity. */
  disabled?: boolean;
  /** Optional NativeWind utility classes for layout sizing/margins. */
  className?: string;
  /** Optional container style override (e.g., runtime animated/computed styles). */
  style?: StyleProp<ViewStyle>;
};

/**
 * Reusable pill/rounded action button matching `Vasto Components • Local Library`
 * and `06_Sign_In_Focus_and_Pressed`.
 */
export function PrimaryButton({
  label,
  onPress,
  variant = "primary",
  disabled = false,
  className = "",
  style,
}: PrimaryButtonProps) {
  const variantClasses =
    variant === "primary"
      ? "bg-vasto-primary active:bg-vasto-primaryStrong"
      : "bg-vasto-surfaceSoft dark:bg-vasto-surfaceSoftDark active:bg-vasto-surfaceMuted dark:active:bg-vasto-surfaceMutedDark";

  const labelColorClass =
    variant === "primary"
      ? "text-white"
      : "text-vasto-text dark:text-vasto-textDark";

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      disabled={disabled}
      onPress={onPress}
      className={`min-h-[48px] sm:min-h-[52px] items-center justify-center rounded-[20px] px-4 sm:px-5 active:opacity-95 disabled:opacity-55 ${variantClasses} ${className}`}
      // TODO(nativewind): dynamic — forwards optional runtime style prop from caller
      style={style}
    >
      <Text
        className={`text-[14px] sm:text-[15px] font-bold tracking-[-0.1px] ${labelColorClass}`}
      >
        {label}
      </Text>
    </Pressable>
  );
}
