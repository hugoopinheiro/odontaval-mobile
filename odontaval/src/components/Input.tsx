import React, { useState } from "react";
import {
  View,
  TextInput,
  Text,
  TouchableOpacity,
  TextInputProps,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface Props extends TextInputProps {
  label?: string;
  error?: string;
  leftIcon?: keyof typeof Ionicons.glyphMap;
  isPassword?: boolean;
}

export function Input({
  label,
  error,
  leftIcon,
  isPassword,
  ...rest
}: Props) {
  const [show, setShow] = useState(false);

  return (
    <View className="mb-4">
      {label && (
        <Text className="text-gray-700 text-sm font-medium mb-1">
          {label}
        </Text>
      )}
      <View
        className={`flex-row items-center border rounded-lg px-3 bg-white ${
          error ? "border-red-400" : "border-gray-300"
        }`}
      >
        {leftIcon && (
          <Ionicons
            name={leftIcon}
            size={18}
            color="#9CA3AF"
            style={{ marginRight: 8 }}
          />
        )}
        <TextInput
          className="flex-1 py-3 text-gray-800 text-sm"
          placeholderTextColor="#9CA3AF"
          secureTextEntry={isPassword && !show}
          autoCapitalize="none"
          {...rest}
        />
        {isPassword && (
          <TouchableOpacity onPress={() => setShow((s) => !s)}>
            <Ionicons
              name={show ? "eye-off-outline" : "eye-outline"}
              size={18}
              color="#9CA3AF"
            />
          </TouchableOpacity>
        )}
      </View>
      {error && (
        <Text className="text-red-500 text-xs mt-1">{error}</Text>
      )}
    </View>
  );
}
