import React from "react";
import { View, Text } from "react-native";

export default function HomeScreen() {
  return (
    <View className="flex-1 items-center justify-center bg-green-100">
      <Text className="text-4xl font-bold text-green-900">
        AgriMarket
      </Text>

      <Text className="mt-4 text-xl text-green-700">
        Fresh from farm 🌱
      </Text>
    </View>
  );
} 