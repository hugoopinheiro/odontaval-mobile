import React from "react";
import { View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface Props {
  label: string;
  value: string | number;
  sublabel: string;
  icon: keyof typeof Ionicons.glyphMap;
  iconColor: string;
  iconBg: string;
  valueColor?: string;
}

export function SummaryCard({
  label,
  value,
  sublabel,
  icon,
  iconColor,
  iconBg,
  valueColor = "#7C3AED",
}: Props) {
  return (
    <View className="flex-1 bg-white rounded-2xl p-3 items-center"
      style={{
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.06,
        shadowRadius: 4,
        elevation: 2,
      }}
    >
      <View
        className="w-8 h-8 rounded-full items-center justify-center mb-1.5"
        style={{ backgroundColor: iconBg }}
      >
        <Ionicons name={icon} size={16} color={iconColor} />
      </View>
      <Text className="text-gray-400 text-xs mb-0.5 text-center" numberOfLines={1}>
        {label}
      </Text>
      <Text
        className="text-2xl font-bold"
        style={{ color: valueColor }}
      >
        {value}
      </Text>
      <Text className="text-gray-400 text-xs mt-0.5 text-center" numberOfLines={1}>
        {sublabel}
      </Text>
    </View>
  );
}
