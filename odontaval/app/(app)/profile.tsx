import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

import { AppHeader } from "@/components/AppHeader";
import { SectionCard } from "@/components/SectionCard";
import { Button } from "@/components/Button";
import { useAuthStore } from "@/store/authStore";

// ─── Helper: role display ─────────────────────────────────────────────────────

function getRoleLabel(roleName?: string) {
  if (roleName === "STUDENT") return "Aluno";
  if (roleName === "PROFESSOR") return "Professor";
  if (roleName === "ADMIN") return "Administrador";
  return "Usuário";
}

function getRoleBadgeStyle(roleName?: string) {
  if (roleName === "STUDENT") return { bg: "#EDE9FE", text: "#6D28D9" };
  if (roleName === "PROFESSOR") return { bg: "#DBEAFE", text: "#1D4ED8" };
  if (roleName === "ADMIN") return { bg: "#FEE2E2", text: "#B91C1C" };
  return { bg: "#F3F4F6", text: "#374151" };
}

// ─── Sub-component: info row ──────────────────────────────────────────────────

interface InfoRowProps {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value: string;
  valueColor?: string;
}

function InfoRow({ icon, label, value, valueColor }: InfoRowProps) {
  return (
    <View className="flex-row items-start py-3 border-b border-gray-100">
      <View className="w-8 items-center mt-0.5">
        <Ionicons name={icon} size={18} color="#7C3AED" />
      </View>
      <View className="flex-1">
        <Text className="text-gray-400 text-xs mb-0.5">{label}</Text>
        <Text
          className="text-gray-800 font-semibold text-sm"
          style={valueColor ? { color: valueColor } : undefined}
        >
          {value || "—"}
        </Text>
      </View>
    </View>
  );
}

// ─── Screen ───────────────────────────────────────────────────────────────────

export default function ProfileScreen() {
  const router = useRouter();

  // All user data comes from authStore — populated after login via GET /api/v1/users/:id
  const user = useAuthStore((s) => s.user);

  const initials =
    user?.name
      ?.split(" ")
      .slice(0, 2)
      .map((w) => w[0])
      .join("")
      .toUpperCase() ?? "??";

  const primaryRole = user?.roles?.[0]?.name;
  const roleLabel = getRoleLabel(primaryRole);
  const badgeStyle = getRoleBadgeStyle(primaryRole);

  const formattedCreatedAt = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString("pt-BR")
    : null;

  return (
    <View className="flex-1 bg-gray-50">
      <AppHeader />

      {/* Breadcrumb */}
      <View className="flex-row items-center gap-1 px-4 pt-3 pb-1">
        <TouchableOpacity
          onPress={() => router.back()}
          className="flex-row items-center gap-1"
        >
          <Ionicons name="arrow-back" size={13} color="#6B7280" />
          <Text className="text-gray-500 text-xs">Mais</Text>
        </TouchableOpacity>
        <Ionicons name="chevron-forward" size={12} color="#9CA3AF" />
        <Text className="text-gray-500 text-xs">Meu perfil</Text>
      </View>

      <ScrollView
        contentContainerStyle={{ padding: 16, paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Avatar card ─────────────────────────────────────────────── */}
        <View
          className="bg-white rounded-2xl border border-gray-100 p-5 mb-4"
          style={{
            shadowColor: "#7C3AED",
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.08,
            shadowRadius: 12,
            elevation: 4,
          }}
        >
          <View className="flex-row items-center gap-4">
            {/* Avatar with camera overlay */}
            <View className="relative">
              <View
                className="w-20 h-20 rounded-full items-center justify-center"
                style={{ backgroundColor: "#EDE9FE" }}
              >
                <Text
                  className="font-bold text-2xl"
                  style={{ color: "#6D28D9" }}
                >
                  {initials}
                </Text>
              </View>
              <TouchableOpacity
                className="absolute bottom-0 right-0 bg-white border border-gray-200 rounded-full w-7 h-7 items-center justify-center"
                style={{ elevation: 2 }}
                onPress={() =>
                  Alert.alert("Foto", "Funcionalidade em desenvolvimento.")
                }
              >
                <Ionicons name="camera-outline" size={14} color="#374151" />
              </TouchableOpacity>
            </View>

            {/* Name, email, role badge */}
            <View className="flex-1">
              <Text
                className="text-gray-800 font-bold text-lg leading-tight"
                numberOfLines={2}
              >
                {user?.name ?? "—"}
              </Text>
              <Text
                className="text-gray-400 text-xs mt-0.5"
                numberOfLines={1}
              >
                {user?.email ?? "—"}
              </Text>

              {/* Role badge */}
              <View
                className="rounded-full px-3 py-0.5 mt-2 self-start"
                style={{ backgroundColor: badgeStyle.bg }}
              >
                <Text
                  className="text-xs font-semibold"
                  style={{ color: badgeStyle.text }}
                >
                  {roleLabel}
                </Text>
              </View>
            </View>
          </View>

          {/* Divider */}
          <View className="h-px bg-gray-100 mt-4 mb-3" />

          {/* Quick stats row */}
          <View className="flex-row justify-around">
            <View className="items-center">
              <Text className="text-primary-500 font-bold text-lg">
                {user?.roles?.length ?? 0}
              </Text>
              <Text className="text-gray-400 text-xs">
                {user?.roles?.length === 1 ? "Perfil" : "Perfis"}
              </Text>
            </View>
            <View className="w-px bg-gray-100" />
            <View className="items-center">
              <Text className="text-primary-500 font-bold text-lg">
                {formattedCreatedAt ? formattedCreatedAt.split("/")[2] : "—"}
              </Text>
              <Text className="text-gray-400 text-xs">Ano de entrada</Text>
            </View>
            <View className="w-px bg-gray-100" />
            <View className="items-center">
              <View
                className="rounded-full px-2 py-0.5"
                style={{ backgroundColor: "#D1FAE5" }}
              >
                <Text
                  className="text-xs font-semibold"
                  style={{ color: "#065F46" }}
                >
                  Ativo
                </Text>
              </View>
              <Text className="text-gray-400 text-xs mt-0.5">Status</Text>
            </View>
          </View>
        </View>

        {/* ── Dados da conta ───────────────────────────────────────────── */}
        <SectionCard title="Dados da conta">
          <InfoRow
            icon="person-outline"
            label="Nome completo"
            value={user?.name ?? "—"}
          />
          <InfoRow
            icon="mail-outline"
            label="E-mail"
            value={user?.email ?? "—"}
          />
          <InfoRow
            icon="shield-checkmark-outline"
            label="Perfil de acesso"
            value={user?.roles?.map((r) => getRoleLabel(r.name)).join(", ") ?? "—"}
            valueColor="#7C3AED"
          />
          {formattedCreatedAt && (
            <InfoRow
              icon="calendar-outline"
              label="Membro desde"
              value={formattedCreatedAt}
            />
          )}
        </SectionCard>

        {/* ── Actions ──────────────────────────────────────────────────── */}
        <View className="gap-3 mt-2">
          <Button
            label="Editar perfil"
            variant="outline"
            size="lg"
            onPress={() =>
              Alert.alert(
                "Editar perfil",
                "Esta funcionalidade permitirá atualizar nome e e-mail via PUT /api/v1/users/:id."
              )
            }
            leftIcon="pencil-outline"
          />
          <Button
            label="Alterar senha"
            variant="ghost"
            size="lg"
            onPress={() =>
              Alert.alert(
                "Alterar senha",
                "Esta funcionalidade permitirá atualizar a senha via PUT /api/v1/users/:id/password."
              )
            }
            leftIcon="lock-closed-outline"
          />
        </View>
      </ScrollView>
    </View>
  );
}

