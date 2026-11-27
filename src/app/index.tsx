import { Link } from "expo-router";
import { verifyInstallation } from "nativewind";
import { Text, View } from "react-native";

export default function Index() {
  verifyInstallation();

  return (
    <View className={"bg-slate-400 p-10"}>
      <Text className="text-xl font-bold text-red-300">
        Edit src/app/index.tsx to edit this screen.
      </Text>
      
      <Link href="/(auth)/signup">Sign Up</Link>
    </View>
  );
}
;
