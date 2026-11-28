import React from "react";
import { Text, View, Image } from "react-native";

type VastoLogoMarkProps = {
  /** Show the lowercase "vasto" wordmark next to the rounded icon badge. */
  showWordmark?: boolean;
  /** Size of the square icon badge in density-independent pixels. */
  badgeSize?: number;
};

/**
 * Brand mark used on the Welcome screen (`01 Welcome • Animated Home`).
 * Renders a rounded-square primary badge with a centered "V" and optional wordmark.
 */
export function VastoLogoMark({
  showWordmark = true,
  badgeSize = 44,
}: VastoLogoMarkProps) {
  return (
    <View className="flex-row items-center gap-3">
      <View
        className="items-center justify-center bg-vasto-primary"
        // TODO(nativewind): dynamic — dimensions and borderRadius scale from runtime badgeSize prop
        style={{
          width: badgeSize,
          height: badgeSize,
          borderRadius: Math.round(badgeSize * 0.28),
        }}
      >
        <Image source={require("../../assets/Logo/vasto-transparent.png")} 
        className={"h-[50px] w-[50px]"}
        style={{ fontSize: Math.round(badgeSize * 0.52) }}
        />
      </View>

      {showWordmark ? (
        <Text className="text-[22px] sm:text-[24px] font-extrabold tracking-[-0.6px] text-vasto-text dark:text-vasto-textDark">
          vasto
        </Text>
      ) : null}
    </View>
  );
}
