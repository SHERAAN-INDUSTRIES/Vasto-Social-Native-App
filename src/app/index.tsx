import { Link } from "expo-router";
import { verifyInstallation } from "nativewind";
import { Text, View } from "react-native";

export default function Index() {
  verifyInstallation();

  return (
    <View className={"h-full w-full flex justify-center items-center"}>
      <Text className="text-xl font-bold text-red-300">
        Edit src/app/index.tsx to edit this screen.
      </Text>
      
      <Link href="/(auth)/signup">Sign Up</Link>
      <Link href="/(auth)/signin">Sign In</Link>
    </View>
  );
}
;
