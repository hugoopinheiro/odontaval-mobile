import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
  TouchableOpacity,
} from "react-native";
import { useRouter } from "expo-router";
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Ionicons } from "@expo/vector-icons";

import { Input } from "@/components/Input";
import { Button } from "@/components/Button";

import { authService } from "@/services/authService";

const schema = z.object({
  email: z.string().email("E-mail inválido"),
});

type FormData = z.infer<typeof schema>;

export default function ForgotPasswordScreen() {
  const router = useRouter();
  const [sent, setSent] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  async function onSubmit(values: FormData) {
  try {
    await authService.passwordRecovery(values.email);

    setSent(true);
  } catch (error: any) {
    Alert.alert(
      "Erro",
      error?.response?.data?.message ??
        "Não foi possível enviar o e-mail de recuperação."
    );
  }
}

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-gray-50"
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      {/* Header */}
      <View className="bg-primary-500 pt-14 pb-4 px-4 flex-row items-center justify-between">
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <View className="flex-row items-center gap-2">
          <Ionicons name="medical" size={20} color="white" />
          <Text className="text-white text-xl font-bold tracking-widest">ODONTAVAL</Text>
        </View>
        {/* Spacer to keep title centred — no avatar on auth screens */}
        <View className="w-8" />
      </View>

      {/* Breadcrumb */}
      <View className="flex-row items-center gap-1 px-4 pt-3 pb-1">
        <Ionicons name="home-outline" size={13} color="#6B7280" />
        <Text className="text-gray-500 text-xs">Login</Text>
        <Ionicons name="chevron-forward" size={12} color="#9CA3AF" />
        <Text className="text-gray-500 text-xs">Restaurar senha</Text>
      </View>

      <ScrollView
        contentContainerStyle={{ flexGrow: 1, padding: 16 }}
        keyboardShouldPersistTaps="handled"
      >
        <View className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mt-2">
          {sent ? (
            // ── Success state ──────────────────────────────────────────
            <View className="items-center py-4">
              <View className="bg-green-50 w-20 h-20 rounded-full items-center justify-center mb-5">
                <Ionicons name="checkmark-circle-outline" size={48} color="#16A34A" />
              </View>
              <Text className="text-gray-800 text-xl font-bold text-center mb-2">
                Instruções enviadas!
              </Text>
              <Text className="text-gray-500 text-sm text-center leading-5 mb-8">
                Verifique sua caixa de entrada e siga as instruções para redefinir sua senha.
              </Text>
              <Button
                label="Voltar para o login"
                onPress={() => router.replace("/(auth)/login")}
                className="w-full"
                size="lg"
              />
            </View>
          ) : (
            // ── Form state ─────────────────────────────────────────────
            <>
              {/* Lock icon */}
              <View className="items-center mb-6 mt-2">
                <View className="bg-primary-50 w-20 h-20 rounded-full items-center justify-center">
                  <Ionicons name="lock-closed-outline" size={40} color="#7C3AED" />
                </View>
              </View>

              <Text className="text-gray-800 text-2xl font-bold text-center mb-2">
                Restaurar senha
              </Text>
              <Text className="text-gray-500 text-sm text-center leading-5 mb-8">
                Informe seu e-mail cadastrado para receber as instruções de recuperação.
              </Text>

              <Controller
                control={control}
                name="email"
                render={({ field: { onChange, value } }) => (
                  <Input
                    label="E-mail cadastrado"
                    placeholder="Digite seu e-mail"
                    keyboardType="email-address"
                    leftIcon="mail-outline"
                    onChangeText={onChange}
                    value={value}
                    error={errors.email?.message}
                  />
                )}
              />

              <Button
                label="Enviar instruções"
                loading={isSubmitting}
                onPress={handleSubmit(onSubmit)}
                size="lg"
                className="mt-2"
              />

              {/* Divider */}
              <View className="flex-row items-center gap-3 my-5">
                <View className="flex-1 h-px bg-gray-200" />
                <Text className="text-gray-400 text-xs">ou</Text>
                <View className="flex-1 h-px bg-gray-200" />
              </View>

              <Button
                label="Voltar para o login"
                variant="outline"
                size="lg"
                onPress={() => router.back()}
                // prepend arrow icon via label trick
              />
            </>
          )}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
