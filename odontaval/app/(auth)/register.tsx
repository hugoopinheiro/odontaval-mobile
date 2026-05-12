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
import { useRouter } from "expo-router";
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Ionicons } from "@expo/vector-icons";

import { Input } from "@/components/Input";
import { Button } from "@/components/Button";
import { SectionCard } from "@/components/SectionCard";
import { useRegister } from "@/hooks/useAuth";
import { ToothIcon } from "@/components/ToothIcon";

const schema = z
  .object({
    name: z.string().min(3, "Nome muito curto"),
    email: z.string().email("E-mail inválido"),
    password: z.string().min(8, "Mínimo 8 caracteres"),
    confirmPassword: z.string().min(8, "Mínimo 8 caracteres"),
  })
  .refine((d) => d.password === d.confirmPassword, {
    message: "As senhas não coincidem",
    path: ["confirmPassword"],
  });

type FormData = z.infer<typeof schema>;

export default function RegisterScreen() {
  const router = useRouter();
  const { mutate: register, isPending } = useRegister();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  function onSubmit(values: FormData) {
    const { confirmPassword, ...payload } = values;
    register(payload as any, {
      onSuccess: () => {
        Alert.alert(
          "Cadastro realizado!",
          "Verifique seu e-mail para confirmar o cadastro.",
          [{ text: "OK", onPress: () => router.replace("/(auth)/login") }]
        );
      },
      onError: (err: any) => {
        const msg =
          err?.response?.data?.message ?? "Erro ao realizar cadastro.";
        Alert.alert("Erro", msg);
      },
    });
  }

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-gray-50"
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      {/* Header */}
      <View className="bg-primary-500 pt-14 pb-4 px-4 flex-row items-center gap-3">
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <View className="flex-row items-center gap-2">
          <ToothIcon size={22} color="white" />
          <Text className="text-white text-xl font-bold tracking-widest">ODONTAVAL</Text>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={{ padding: 16, paddingBottom: 40 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Breadcrumb */}
        <View className="flex-row items-center gap-1 mb-4">
          <Ionicons name="people-outline" size={14} color="#6B7280" />
          <Text className="text-gray-500 text-xs">Alunos</Text>
          <Ionicons name="chevron-forward" size={12} color="#9CA3AF" />
          <Text className="text-gray-500 text-xs">Cadastro de aluno</Text>
        </View>

        {/* Title */}
        <View className="flex-row items-center gap-2 mb-4">
          <Ionicons name="person-circle-outline" size={26} color="#374151" />
          <Text className="text-gray-800 text-xl font-bold">Cadastro de Aluno</Text>
        </View>

        {/* Dados pessoais */}
        <SectionCard title="Dados pessoais">
          <Controller
            control={control}
            name="name"
            render={({ field: { onChange, value } }) => (
              <Input
                label="Nome completo *"
                placeholder="Digite o nome completo"
                onChangeText={onChange}
                value={value}
                error={errors.name?.message}
              />
            )}
          />

          <Controller
            control={control}
            name="email"
            render={({ field: { onChange, value } }) => (
              <Input
                label="E-mail *"
                placeholder="Digite o e-mail"
                keyboardType="email-address"
                onChangeText={onChange}
                value={value}
                error={errors.email?.message}
              />
            )}
          />
        </SectionCard>

        {/* Acesso ao sistema */}
        <SectionCard title="Acesso ao sistema">
          <Controller
            control={control}
            name="password"
            render={({ field: { onChange, value } }) => (
              <Input
                label="Senha *"
                placeholder="Digite sua senha"
                isPassword
                onChangeText={onChange}
                value={value}
                error={errors.password?.message}
              />
            )}
          />

          <Controller
            control={control}
            name="confirmPassword"
            render={({ field: { onChange, value } }) => (
              <Input
                label="Confirmar senha *"
                placeholder="Confirme a senha"
                isPassword
                onChangeText={onChange}
                value={value}
                error={errors.confirmPassword?.message}
              />
            )}
          />
        </SectionCard>

        {/* Actions */}
        <View className="flex-row gap-3 mt-2">
          <Button
            label="Cancelar"
            variant="outline"
            className="flex-1"
            onPress={() => router.back()}
          />
          <Button
            label="Salvar"
            loading={isPending}
            className="flex-1"
            onPress={handleSubmit(onSubmit)}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
