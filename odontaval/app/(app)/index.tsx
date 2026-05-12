import React, { useEffect } from "react";
import { View, ActivityIndicator } from "react-native";
import { Redirect } from "expo-router";
import { useAuthStore } from "@/store/authStore";

export default function Index() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const isLoading = useAuthStore((s) => s.isLoading);

  if (isLoading) {
    return (
      <View className="flex-1 items-center justify-center bg-primary-500">
        <ActivityIndicator size="large" color="white" />
      </View>
    );
  }

  return isAuthenticated ? (
    <Redirect href="/(app)/(tabs)/avaliacoes" />
  ) : (
    <Redirect href="/(auth)/login" />
  );
}
