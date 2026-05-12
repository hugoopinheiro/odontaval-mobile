import React from "react";
import { View, Text } from "react-native";

interface Props {
  label: string;
  value: number;
}

function getColor(v: number) {
  if (v >= 9) return "#16A34A";
  if (v >= 7) return "#2563EB";
  if (v >= 5) return "#D97706";
  return "#DC2626";
}

export function CriterionRow({ label, value }: Props) {
  const color = getColor(value);
  const pct = (value / 10) * 100;

  return (
    <View className="mb-3">
      <View className="flex-row justify-between mb-1">
        <Text className="text-gray-700 text-sm">{label}</Text>
        <Text className="font-bold text-sm" style={{ color }}>
          {value.toFixed(1)}
        </Text>
      </View>
      <View className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
        <View
          className="h-full rounded-full"
          style={{ width: `${pct}%`, backgroundColor: color }}
        />
      </View>
    </View>
  );
}
