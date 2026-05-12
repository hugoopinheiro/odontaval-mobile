import React from "react";
import { View, Text, TouchableOpacity, Alert, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

import { AppHeader } from "@/components/AppHeader";
import { useAuthStore } from "@/store/authStore";

interface MenuItemProps {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  sublabel?: string;
  onPress: () => void;
  danger?: boolean;
}

function MenuItem({ icon, label, sublabel, onPress, danger }: MenuItemProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      className="flex-row items-center bg-white rounded-xl border border-gray-100 px-4 py-3 mb-2 shadow-sm active:opacity-80"
    >
      <View
        className={`w-9 h-9 rounded-full items-center justify-center mr-3 ${
          danger ? "bg-red-50" : "bg-primary-50"
        }`}
      >
        <Ionicons
          name={icon}
          size={18}
          color={danger ? "#DC2626" : "#7C3AED"}
        />
      </View>
      <View className="flex-1">
        <Text
          className={`font-semibold text-sm ${
            danger ? "text-red-600" : "text-gray-800"
          }`}
        >
          {label}
        </Text>
        {sublabel && (
          <Text className="text-gray-400 text-xs mt-0.5">{sublabel}</Text>
        )}
      </View>
      <Ionicons name="chevron-forward" size={16} color="#9CA3AF" />
    </TouchableOpacity>
  );
}

export default function MaisScreen() {
  const router = useRouter();
  const { user, logout } = useAuthStore();

  const initials =
    user?.name
      ?.split(" ")
      .slice(0, 2)
      .map((w) => w[0])
      .join("")
      .toUpperCase() ?? "??";

  function handleLogout() {
    Alert.alert("Sair", "Deseja realmente sair da conta?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Sair",
        style: "destructive",
        onPress: async () => {
          await logout();
          router.replace("/(auth)/login");
        },
      },
    ]);
  }

  return (
    <View className="flex-1 bg-gray-50">
      <AppHeader />

      <ScrollView
        contentContainerStyle={{ padding: 16, paddingBottom: 80 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Profile card */}
        <View className="bg-primary-500 rounded-2xl p-5 mb-5 flex-row items-center gap-4">
          <View className="bg-white w-14 h-14 rounded-full items-center justify-center">
            <Text className="text-primary-600 font-bold text-xl">{initials}</Text>
          </View>
          <View className="flex-1">
            <Text className="text-white font-bold text-base" numberOfLines={1}>
              {user?.name ?? "Usuário"}
            </Text>
            <Text className="text-purple-200 text-xs mt-0.5" numberOfLines={1}>
              {user?.email ?? "—"}
            </Text>
            <View className="bg-white/20 rounded-full px-2 py-0.5 mt-1.5 self-start">
              <Text className="text-white text-xs font-medium">
                {user?.roles?.[0]?.name === "STUDENT"
                  ? "Aluno"
                  : user?.roles?.[0]?.name === "PROFESSOR"
                  ? "Professor"
                  : "Admin"}
              </Text>
            </View>
          </View>
        </View>

        <Text className="text-gray-500 text-xs font-semibold uppercase tracking-wide mb-2 px-1">
          Conta
        </Text>

        <MenuItem
          icon="person-outline"
          label="Meu perfil"
          sublabel="Ver e editar informações"
          onPress={() => router.push("/(app)/profile")}
        />
        <MenuItem
          icon="lock-closed-outline"
          label="Alterar senha"
          sublabel="Atualizar credenciais de acesso"
          onPress={() => {}}
        />

        <Text className="text-gray-500 text-xs font-semibold uppercase tracking-wide mb-2 mt-4 px-1">
          Sistema
        </Text>

        <MenuItem
          icon="help-circle-outline"
          label="Ajuda"
          sublabel="Dúvidas e suporte"
          onPress={() => {}}
        />
        <MenuItem
          icon="information-circle-outline"
          label="Sobre o ODONTAVAL"
          sublabel="Versão 1.0.0"
          onPress={() => {}}
        />

        <View className="mt-4">
          <MenuItem
            icon="log-out-outline"
            label="Sair da conta"
            onPress={handleLogout}
            danger
          />
        </View>
      </ScrollView>
    </View>
  );
}
