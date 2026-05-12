import React from "react";
import { View, Text } from "react-native";

interface Props {
  title: string;
  children: React.ReactNode;
  rightElement?: React.ReactNode;
}

export function ChartCard({ title, children, rightElement }: Props) {
  return (
    <View
      className="bg-white rounded-2xl p-4 mb-4"
      style={{
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.06,
        shadowRadius: 6,
        elevation: 2,
      }}
    >
      <View className="flex-row items-center justify-between mb-4">
        <Text className="text-gray-800 font-bold text-base">{title}</Text>
        {rightElement}
      </View>
      {children}
    </View>
  );
}
