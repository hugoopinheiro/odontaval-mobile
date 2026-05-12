import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { EvaluationListItem } from "@/types";

interface Props {
  item: EvaluationListItem;
  onPress: () => void;
}

function formatDate(dateStr: string) {
  const d = new Date(dateStr);
  const day = String(d.getDate()).padStart(2, "0");
  const months = [
    "JAN","FEV","MAR","ABR","MAI","JUN",
    "JUL","AGO","SET","OUT","NOV","DEZ",
  ];
  return { day, month: months[d.getMonth()], year: d.getFullYear() };
}

function getGradeColor(v: number) {
  if (v >= 9) return "#16A34A";
  if (v >= 7) return "#2563EB";
  if (v >= 5) return "#D97706";
  return "#DC2626";
}

function getGradeLabel(v: number) {
  if (v >= 9) return "Excelente";
  if (v >= 7) return "Bom";
  if (v >= 5) return "Regular";
  return "Insuficiente";
}

export function EvaluationCard({ item, onPress }: Props) {
  const { day, month, year } = formatDate(item.date);
  // grade can be null/undefined if backend hasn't computed it yet — guard with fallback
  const grade = item.grade ?? 0;
  const color = getGradeColor(grade);
  const label = getGradeLabel(grade);

  return (
    <TouchableOpacity
      onPress={onPress}
      className="bg-white rounded-xl border border-gray-100 mb-3 flex-row items-center overflow-hidden shadow-sm active:opacity-80"
    >
      {/* Date block */}
      <View className="bg-primary-500 items-center justify-center px-4 py-5 min-w-[70px]">
        <Text className="text-white text-2xl font-bold">{day}</Text>
        <Text className="text-purple-200 text-xs font-semibold uppercase tracking-wide">
          {month}
        </Text>
        <Text className="text-purple-300 text-xs">{year}</Text>
      </View>

      {/* Content */}
      <View className="flex-1 px-4 py-3">
        <Text className="text-gray-800 font-semibold text-sm" numberOfLines={1}>
          {item.title}
        </Text>
        <Text className="text-gray-500 text-xs mt-0.5" numberOfLines={1}>
          Semestre: {item.academicSemester}
        </Text>
        <Text className="text-gray-400 text-xs mt-0.5" numberOfLines={1}>
          {item.evaluationNumber ?? "—"} · Box: {item.box ?? "—"}
        </Text>
      </View>

      {/* Right: grade + eye */}
      <View className="pr-4 items-center flex-row gap-2">
        <View className="items-end">
          <Text className="font-bold text-lg" style={{ color }}>
            {grade.toFixed(1)}
          </Text>
          <Text className="text-xs font-semibold" style={{ color }}>
            {label}
          </Text>
        </View>
        <Ionicons name="eye-outline" size={18} color="#9CA3AF" />
      </View>
    </TouchableOpacity>
  );
}