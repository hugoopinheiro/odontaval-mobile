import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  RefreshControl,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

import { AppHeader } from "@/components/AppHeader";
import { EvaluationCard } from "@/components/EvaluationCard";
import { LoadingSpinner, EmptyState, ErrorState } from "@/components/StateComponents";
import { useEvaluations } from "@/hooks/useEvaluations";
import { useAuthStore } from "@/store/authStore";
import { EvaluationListItem } from "@/types";

export default function AvaliacoesScreen() {
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const [search, setSearch] = useState("");

  const studentId =
    user?.roles.some((r) => r.name === "STUDENT") ? user.id : undefined;

  // Note: backend GET /api/v1/evaluations only supports ?studentId — no semester filter
  const { data, isLoading, isError, refetch, isRefetching } =
    useEvaluations(studentId);

  // Semester filter is applied client-side from the full list
  const filtered = (data ?? []).filter((ev) => {
    const q = search.toLowerCase();
    return (
      ev.academicSemester?.toLowerCase().includes(q) ||
      ev.title?.toLowerCase().includes(q) ||
      ev.evaluationNumber?.toLowerCase().includes(q) ||
      ev.box?.toLowerCase().includes(q)
    );
  });

  return (
    <View className="flex-1 bg-gray-50">
      <AppHeader />

      {/* Breadcrumb + title */}
      <View className="px-4 pt-4 pb-2">
        <View className="flex-row items-center gap-1 mb-2">
          <Ionicons name="clipboard-outline" size={14} color="#6B7280" />
          <Text className="text-gray-500 text-xs">Avaliações</Text>
        </View>
        <Text className="text-gray-800 text-lg font-bold">
          Vizualização de Avaliações
        </Text>
      </View>

      {/* Search + Filter */}
      <View className="flex-row items-center gap-2 px-4 pb-3">
        <View className="flex-1 flex-row items-center bg-white border border-gray-200 rounded-lg px-3 h-10">
          <Ionicons name="search-outline" size={16} color="#9CA3AF" />
          <TextInput
            className="flex-1 ml-2 text-sm text-gray-700"
            placeholder="Buscar avaliação..."
            placeholderTextColor="#9CA3AF"
            value={search}
            onChangeText={setSearch}
          />
        </View>
        <TouchableOpacity className="flex-row items-center gap-1 bg-white border border-gray-200 rounded-lg px-3 h-10">
          <Ionicons name="filter-outline" size={16} color="#374151" />
          <Text className="text-gray-700 text-sm font-medium">Filtro</Text>
        </TouchableOpacity>
      </View>

      {/* Content */}
      {isLoading ? (
        <LoadingSpinner message="Carregando avaliações..." />
      ) : isError ? (
        <ErrorState onRetry={refetch} />
      ) : (
        <FlatList<EvaluationListItem>
          data={filtered}
          keyExtractor={(item) => String(item.id)}
          contentContainerStyle={{ padding: 16, paddingBottom: 80 }}
          refreshControl={
            <RefreshControl
              refreshing={isRefetching}
              onRefresh={refetch}
              colors={["#7C3AED"]}
              tintColor="#7C3AED"
            />
          }
          renderItem={({ item }) => (
            <EvaluationCard
              item={item}
              onPress={() => router.push(`/(app)/evaluation/${item.id}`)}
            />
          )}
          ListEmptyComponent={
            <EmptyState
              icon="clipboard-outline"
              title="Nenhuma avaliação encontrada"
              subtitle="Suas avaliações aparecerão aqui quando forem registradas."
            />
          }
          ListFooterComponent={
            filtered.length > 0 ? (
              <View className="flex-row items-center justify-center gap-2 mt-4">
                {[1, 2, 3, 4].map((p) => (
                  <TouchableOpacity
                    key={p}
                    className={`w-8 h-8 rounded-lg items-center justify-center ${
                      p === 1 ? "bg-primary-500" : "bg-white border border-gray-200"
                    }`}
                  >
                    <Text
                      className={`text-sm font-semibold ${
                        p === 1 ? "text-white" : "text-gray-600"
                      }`}
                    >
                      {p}
                    </Text>
                  </TouchableOpacity>
                ))}
                <TouchableOpacity className="w-8 h-8 rounded-lg items-center justify-center bg-white border border-gray-200">
                  <Ionicons name="chevron-forward" size={14} color="#374151" />
                </TouchableOpacity>
              </View>
            ) : null
          }
        />
      )}
    </View>
  );
}