import React from "react";
import {
  View,
  Text,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
  TouchableOpacity,
} from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Ionicons } from "@expo/vector-icons";

import { Input } from "@/components/Input";
import { Button } from "@/components/Button";
import { authService } from "@/services/authService";

const schema = z
  .object({
    password: z
      .string()
      .min(8, "A senha deve possuir pelo menos 8 caracteres"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "As senhas não coincidem",
    path: ["confirmPassword"],
  });

type FormData = z.infer<typeof schema>;

export default function ResetPasswordScreen() {
  const router = useRouter();

  const { userId, token } = useLocalSearchParams<{
    userId: string;
    token: string;
  }>();

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  async function onSubmit(values: FormData) {
    try {
      if (!userId || !token) {
        Alert.alert(
          "Link inválido",
          "O link de recuperação está incompleto ou inválido."
        );
        return;
      }

      await authService.resetPassword({
        userId,
        recoveryToken: token,
        newPassword: values.password,
      });

      Alert.alert(
        "Senha redefinida",
        "Sua senha foi alterada com sucesso.",
        [
          {
            text: "OK",
            onPress: () => router.replace("/(auth)/login"),
          },
        ]
      );
    } catch (error: any) {
      Alert.alert(
        "Erro",
        error?.response?.data?.message ??
          "Não foi possível redefinir sua senha."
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
          <Text className="text-white text-xl font-bold tracking-widest">
            ODONTAVAL
          </Text>
        </View>

        <View className="w-8" />
      </View>

      {/* Breadcrumb */}
      <View className="flex-row items-center gap-1 px-4 pt-3 pb-1">
        <Ionicons name="home-outline" size={13} color="#6B7280" />
        <Text className="text-gray-500 text-xs">Login</Text>
        <Ionicons name="chevron-forward" size={12} color="#9CA3AF" />
        <Text className="text-gray-500 text-xs">Nova senha</Text>
      </View>

      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          padding: 16,
        }}
        keyboardShouldPersistTaps="handled"
      >
        <View className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mt-2">
          {/* Icon */}
          <View className="items-center mb-6 mt-2">
            <View className="bg-primary-50 w-20 h-20 rounded-full items-center justify-center">
              <Ionicons
                name="shield-checkmark-outline"
                size={40}
                color="#7C3AED"
              />
            </View>
          </View>

          <Text className="text-gray-800 text-2xl font-bold text-center mb-2">
            Criar nova senha
          </Text>

          <Text className="text-gray-500 text-sm text-center leading-5 mb-8">
            Digite uma nova senha para sua conta.
          </Text>

          <Controller
            control={control}
            name="password"
            render={({ field: { onChange, value } }) => (
              <Input
                label="Nova senha"
                placeholder="Digite sua nova senha"
                secureTextEntry
                leftIcon="lock-closed-outline"
                value={value}
                onChangeText={onChange}
                error={errors.password?.message}
              />
            )}
          />

          <Controller
            control={control}
            name="confirmPassword"
            render={({ field: { onChange, value } }) => (
              <Input
                label="Confirmar senha"
                placeholder="Confirme sua nova senha"
                secureTextEntry
                leftIcon="lock-closed-outline"
                value={value}
                onChangeText={onChange}
                error={errors.confirmPassword?.message}
              />
            )}
          />

          <Button
            label="Redefinir senha"
            loading={isSubmitting}
            onPress={handleSubmit(onSubmit)}
            size="lg"
            className="mt-4"
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}