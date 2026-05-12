import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { ToothIcon } from "./ToothIcon";
import { useAuthStore } from "@/store/authStore";
import { useRouter } from "expo-router";

interface Props {
  showBack?: boolean;
}

export function AppHeader({ showBack = false }: Props) {
  const user = useAuthStore((s) => s.user);
  const router = useRouter();

  const initials =
    user?.name
      ?.split(" ")
      .slice(0, 2)
      .map((w) => w[0])
      .join("")
      .toUpperCase() ?? "??";

  return (
    <View className="bg-primary-500 px-4 pt-12 pb-4 flex-row items-center justify-between">

      {/* Left: back arrow or empty spacer */}
      {showBack ? (
        <TouchableOpacity
          onPress={() => router.back()}
          className="w-9 h-9 items-center justify-center"
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
      ) : (
        <View className="w-9" />
      )}

      {/* Center: brand */}
      <View className="flex-row items-center gap-2">
        <ToothIcon size={22} color="white" />
        <Text className="text-white text-xl font-bold tracking-widest">
          ODONTAVAL
        </Text>
      </View>

      {/* Right: user avatar */}
      <TouchableOpacity
        onPress={() => router.push("/(app)/profile")}
        className="bg-gray-200 w-9 h-9 rounded-full items-center justify-center"
      >
        <Text className="text-primary-600 font-bold text-sm">{initials}</Text>
      </TouchableOpacity>
    </View>
  );
}