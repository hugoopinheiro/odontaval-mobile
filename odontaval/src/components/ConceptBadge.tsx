import React from "react";
import { View, Text } from "react-native";

interface Props {
  value: number;
  size?: "sm" | "md" | "lg";
}

function getLabel(v: number) {
  if (v >= 9) return "Excelente";
  if (v >= 7) return "Bom";
  if (v >= 5) return "Regular";
  return "Insuficiente";
}

function getColor(v: number) {
  if (v >= 9) return "#16A34A";
  if (v >= 7) return "#2563EB";
  if (v >= 5) return "#D97706";
  return "#DC2626";
}

export function ConceptBadge({ value, size = "md" }: Props) {
  const color = getColor(value);
  const label = getLabel(value);
  const numSize = size === "lg" ? "text-4xl" : size === "sm" ? "text-lg" : "text-2xl";
  const labelSize = size === "sm" ? "text-xs" : "text-sm";

  return (
    <View className="items-end">
      <Text className={`font-bold ${numSize}`} style={{ color }}>
        {value.toFixed(1)}
      </Text>
      <Text className={`font-semibold ${labelSize}`} style={{ color }}>
        {label}
      </Text>
    </View>
  );
}
