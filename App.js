
import "./global.css";

import { Text, View } from "react-native";

export default function App() {
  return (
    <View className="flex-1 items-center justify-center bg-background">
      <View className="rounded-2xl bg-primary p-8">
        <Text className="text-3xl font-bold text-white">
          AgriMarket
        </Text>

        <Text className="mt-2 text-white">
          Fresh from farm, direct to you.
        </Text>
      </View>
    </View>
  );
}
