import React from "react";
import { View, Text, ActivityIndicator } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export function LoadingSpinner({ message = "Carregando..." }: { message?: string }) {
  return (
    <View className="flex-1 items-center justify-center gap-3">
      <ActivityIndicator size="large" color="#7C3AED" />
      <Text className="text-gray-500 text-sm">{message}</Text>
    </View>
  );
}

interface EmptyStateProps {
  icon?: keyof typeof Ionicons.glyphMap;
  title: string;
  subtitle?: string;
}

export function EmptyState({
  icon = "document-text-outline",
  title,
  subtitle,
}: EmptyStateProps) {
  return (
    <View className="flex-1 items-center justify-center px-8 gap-3">
      <Ionicons name={icon} size={56} color="#D1D5DB" />
      <Text className="text-gray-700 text-lg font-semibold text-center">{title}</Text>
      {subtitle && (
        <Text className="text-gray-400 text-sm text-center">{subtitle}</Text>
      )}
    </View>
  );
}

export function ErrorState({ message, onRetry }: { message?: string; onRetry?: () => void }) {
  return (
    <View className="flex-1 items-center justify-center px-8 gap-3">
      <Ionicons name="alert-circle-outline" size={56} color="#F87171" />
      <Text className="text-gray-700 text-lg font-semibold text-center">
        Algo deu errado
      </Text>
      <Text className="text-gray-400 text-sm text-center">
        {message ?? "Não foi possível carregar os dados."}
      </Text>
    </View>
  );
}
