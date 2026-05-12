import React from "react";
import {
  View,
  Text,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
  TouchableOpacity
} from "react-native";
import { useRouter } from "expo-router";
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { Input } from "@/components/Input";
import { Button } from "@/components/Button";
import { useLogin } from "@/hooks/useAuth";
import { ToothIcon } from "@/components/ToothIcon";

const schema = z.object({
  email: z.string().email("E-mail inválido"),
  password: z.string().min(5, "Mínimo 5 caracteres"),
});

type FormData = z.infer<typeof schema>;

export default function LoginScreen() {
  const router = useRouter();
  const { mutate: login, isPending } = useLogin();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  function onSubmit(values: FormData) {
    login(values, {
      onSuccess: () => router.replace("/(app)/(tabs)/avaliacoes"),
      onError: (err: any) => {
        const msg =
          err?.response?.data?.message ?? "Credenciais inválidas. Tente novamente.";
        Alert.alert("Erro ao entrar", msg);
      },
    });
  }

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-gray-50"
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      {/* Purple header */}
      <View className="bg-primary-500 pt-16 pb-10 px-6 items-center">
        <View className="flex-row items-center gap-2 mb-2">
          <ToothIcon size={22} color="white" />
          <Text className="text-white text-2xl font-bold tracking-widest">
            ODONTAVAL
          </Text>
        </View>
        <Text className="text-purple-200 text-sm">
          Avaliação clínica odontológica
        </Text>
      </View>

      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
      >
        <View className="flex-1 px-6 pt-8">
          <Text className="text-gray-800 text-xl font-bold mb-1">
            Bem-vindo de volta 
          </Text>
          <Text className="text-gray-500 text-sm mb-8">
            Entre com suas credenciais para continuar
          </Text>

          <Controller
            control={control}
            name="email"
            render={({ field: { onChange, value } }) => (
              <Input
                label="E-mail"
                placeholder="Digite o e-mail"
                keyboardType="email-address"
                leftIcon="mail-outline"
                onChangeText={onChange}
                value={value}
                error={errors.email?.message}
              />
            )}
          />

          <Controller
            control={control}
            name="password"
            render={({ field: { onChange, value } }) => (
              <Input
                label="Senha"
                placeholder="Digite sua senha"
                leftIcon="lock-closed-outline"
                isPassword
                onChangeText={onChange}
                value={value}
                error={errors.password?.message}
              />
            )}
          />

          <TouchableOpacity
            className="items-end mb-3"
            onPress={() => router.push("/(auth)/forgot-password")}
          >
            <Text className="text-primary-500 text-sm font-medium">
              Esqueci minha senha
            </Text>
          </TouchableOpacity>

          <Button
            label="Entrar"
            loading={isPending}
            onPress={handleSubmit(onSubmit)}
            size="lg"
            className="mt-1"
          />

          <View className="flex-row items-center justify-center mt-6 gap-1">
            <Text className="text-gray-500 text-sm">Não tem conta?</Text>
            <Text
              className="text-primary-500 font-semibold text-sm"
              onPress={() => router.push("/(auth)/register")}
            >
              Cadastre-se
            </Text>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
