import React from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

import { SectionCard } from "@/components/SectionCard";
import { CriterionRow } from "@/components/CriterionRow";
import { ErrorState } from "@/components/StateComponents";
import { useEvaluationDetail } from "@/hooks/useEvaluations";
import { AppHeader } from "@/components/AppHeader";

function formatDate(dateStr?: string) {
  if (!dateStr) return "—";
  const d = new Date(dateStr);
  return d.toLocaleDateString("pt-BR");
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

// Backend stores criteria as negative deduction values (e.g. -1 = lost 1 point from 10)
// Convert to 0–10 display scale: displayValue = 10 + deductionValue
function deductionToDisplay(val: number | undefined | null): number {
  if (val === undefined || val === null || isNaN(Number(val))) return 0;
  // If value is already in 0–10 range (positive), return as-is
  if (val >= 0) return Math.min(10, val);
  return Math.max(0, 10 + val);
}

export default function EvaluationDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const numId = Number(id);

  const { data: ev, isLoading, isError, refetch } = useEvaluationDetail(numId);

  const criteria = ev
    ? [
        { label: "Pontualidade",       value: deductionToDisplay(ev.punctuality) },
        { label: "Instrumental",       value: deductionToDisplay(ev.instrumental) },
        { label: "Organização do box", value: deductionToDisplay(ev.boxOrganization) },
        { label: "Biossegurança",      value: deductionToDisplay(ev.biosecurity) },
        { label: "Ética",              value: deductionToDisplay(ev.ethics) },
      ]
    : [];

  const grade = ev?.grade ?? 0;
  const gradeColor = getGradeColor(grade);
  const gradeLabel = getGradeLabel(grade);

  return (
    <View className="flex-1 bg-gray-50">
      <AppHeader />

      {/* Breadcrumb */}
      <View className="px-4 pt-3 pb-1 flex-row items-center gap-1">
        <TouchableOpacity
          onPress={() => router.back()}
          className="flex-row items-center gap-1 mr-1"
        >
          <Ionicons name="arrow-back" size={16} color="#6B7280" />
          <Text className="text-gray-500 text-xs">Avaliações</Text>
        </TouchableOpacity>
        <Ionicons name="chevron-forward" size={12} color="#9CA3AF" />
        <Text className="text-gray-500 text-xs">Detalhes da avaliação</Text>
      </View>

      {isLoading ? (
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color="#7C3AED" />
        </View>
      ) : isError || !ev ? (
        <ErrorState onRetry={refetch} message="Avaliação não encontrada." />
      ) : (
        <ScrollView
          contentContainerStyle={{ padding: 16, paddingBottom: 40 }}
          showsVerticalScrollIndicator={false}
        >
          {/* Header card — student info + grade */}
          <View className="bg-white rounded-xl border border-gray-100 p-4 mb-3 shadow-sm flex-row items-start justify-between">
            <View className="flex-1 pr-3">
              {/* Student avatar + name */}
              <View className="flex-row items-center gap-3 mb-2">
                <View className="bg-primary-100 w-10 h-10 rounded-full items-center justify-center">
                  <Text className="text-primary-600 font-bold text-sm">
                    {(ev.studentName ?? "?")
                      .split(" ")
                      .slice(0, 2)
                      .map((w) => w[0])
                      .join("")
                      .toUpperCase()}
                  </Text>
                </View>
                <View>
                  <Text className="text-gray-800 font-bold text-sm">
                    {ev.studentName ?? "—"}
                  </Text>
                  {ev.studentEmail && (
                    <Text className="text-gray-400 text-xs">{ev.studentEmail}</Text>
                  )}
                </View>
              </View>

              <Text className="text-gray-800 font-bold text-base">{ev.title}</Text>

              <View className="flex-row items-center gap-1 mt-1">
                <Ionicons name="bookmark-outline" size={13} color="#9CA3AF" />
                <Text className="text-gray-500 text-xs">
                  {ev.evaluationNumber ?? "—"}
                </Text>
              </View>
              <View className="flex-row items-center gap-1 mt-0.5">
                <Ionicons name="school-outline" size={13} color="#9CA3AF" />
                <Text className="text-gray-500 text-xs">
                  Semestre: {ev.academicSemester}
                </Text>
              </View>
              {ev.specialismName && (
                <View className="flex-row items-center gap-1 mt-0.5">
                  <Ionicons name="medical-outline" size={13} color="#9CA3AF" />
                  <Text className="text-gray-500 text-xs">{ev.specialismName}</Text>
                </View>
              )}
            </View>

            {/* Final grade */}
            <View className="items-end">
              <Text className="text-gray-500 text-xs mb-0.5">Nota final</Text>
              <Text className="font-bold text-4xl" style={{ color: gradeColor }}>
                {grade.toFixed(1)}
              </Text>
              <Text className="font-semibold text-sm" style={{ color: gradeColor }}>
                {gradeLabel}
              </Text>
            </View>
          </View>

          {/* Exam info */}
          <View className="bg-white rounded-xl border border-gray-100 p-4 mb-3 shadow-sm">
            <View className="flex-row items-center gap-2 mb-1.5">
              <Ionicons name="calendar-outline" size={14} color="#7C3AED" />
              <Text className="text-gray-500 text-xs">
                Data: {formatDate(ev.date)}
              </Text>
            </View>
            {ev.professorName && (
              <View className="flex-row items-center gap-2 mb-1">
                <Ionicons name="person-outline" size={14} color="#9CA3AF" />
                <Text className="text-gray-500 text-xs">
                  Professor: {ev.professorName}
                </Text>
              </View>
            )}
            {ev.box && (
              <View className="flex-row items-center gap-2 mb-1">
                <Ionicons name="location-outline" size={14} color="#9CA3AF" />
                <Text className="text-gray-500 text-xs">{ev.box}</Text>
              </View>
            )}
            {ev.procedurePerformed && (
              <View className="flex-row items-center gap-2">
                <Ionicons name="construct-outline" size={14} color="#9CA3AF" />
                <Text className="text-gray-500 text-xs">{ev.procedurePerformed}</Text>
              </View>
            )}
          </View>

          {/* Criteria */}
          <SectionCard title="Critérios da Avaliação">
            {criteria.map((c) => (
              <CriterionRow key={c.label} label={c.label} value={c.value} />
            ))}
          </SectionCard>

          {/* Goals */}
          {ev.goals && (
            <SectionCard title="Objetivos da avaliação">
              <Text className="text-gray-600 text-sm leading-5">{ev.goals}</Text>
            </SectionCard>
          )}

          {/* Observations */}
          {ev.observations && (
            <SectionCard title="Observações da avaliação">
              <Text className="text-gray-600 text-sm leading-5">
                {ev.observations}
              </Text>
            </SectionCard>
          )}
        </ScrollView>
      )}
    </View>
  );
}

