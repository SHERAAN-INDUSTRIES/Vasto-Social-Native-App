import React, { useState } from "react";
import {
  KeyboardTypeOptions,
  Pressable,
  Text,
  TextInput,
  View,
} from "react-native";
import { VastoIcon, useVastoTheme } from "@/assets/VastoAssets/src";

type AuthTextFieldProps = {
  /** Field label rendered above the input box. */
  label: string;
  /** Controlled input value stored in local UI state. */
  value: string;
  /** Change handler updating local UI state. */
  onChangeText: (text: string) => void;
  /** Placeholder copy shown when empty. */
  placeholder: string;
  /** Masks input text and optionally displays an eye toggle button. */
  secureTextEntry?: boolean;
  /** Keyboard type hint for email/username fields. */
  keyboardType?: KeyboardTypeOptions;
  /** Auto-capitalization behavior. */
  autoCapitalize?: "none" | "sentences" | "words" | "characters";
};

/**
 * Labeled rounded text field used across Sign In and Sign Up screens.
 * Highlights its border with `vasto-primary` when focused, matching
 * `06_Sign_In_Focus_and_Pressed`.
 */
export function AuthTextField({
  label,
  value,
  onChangeText,
  placeholder,
  secureTextEntry = false,
  keyboardType = "default",
  autoCapitalize = "none",
}: AuthTextFieldProps) {
  const { theme } = useVastoTheme();
  const [isFocused, setIsFocused] = useState(false);
  const [isRevealed, setIsRevealed] = useState(false);

  const shouldHideText = secureTextEntry && !isRevealed;

  return (
    <View className="gap-1.5">
      <Text className="text-[13px] font-semibold text-vasto-textSecondary dark:text-vasto-textSecondaryDark">
        {label}
      </Text>

      <View
        className={`min-h-[48px] sm:min-h-[50px] flex-row items-center rounded-[14px] bg-white dark:bg-[#172237] px-3.5 ${
          isFocused
            ? "border-[1.5px] border-vasto-primary"
            : "border border-vasto-border dark:border-vasto-borderDark"
        }`}
      >
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={theme.colors.textMuted}
          secureTextEntry={shouldHideText}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          autoCorrect={false}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className="flex-1 py-2.5 sm:py-3 text-[14px] sm:text-[15px] text-vasto-text dark:text-vasto-textDark"
        />

        {secureTextEntry ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={isRevealed ? "Hide password" : "Show password"}
            hitSlop={8}
            onPress={() => setIsRevealed((prev) => !prev)}
            className="py-1 pl-2"
          >
            <VastoIcon
              name={isRevealed ? "eye-off" : "eye"}
              size={18}
              color={theme.colors.textMuted}
            />
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}
