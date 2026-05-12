import React from "react";
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  TouchableOpacityProps,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface Props extends TouchableOpacityProps {
  label: string;
  loading?: boolean;
  variant?: "primary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  leftIcon?: keyof typeof Ionicons.glyphMap;
}

export function Button({
  label,
  loading,
  variant = "primary",
  size = "md",
  disabled,
  className,
  leftIcon,
  ...rest
}: Props) {
  const base = "rounded-lg items-center justify-center flex-row gap-2";

  const sizeClass =
    size === "sm" ? "px-3 py-2" : size === "lg" ? "px-6 py-4" : "px-5 py-3";

  const variantClass =
    variant === "primary"
      ? "bg-primary-500"
      : variant === "outline"
      ? "border border-primary-500 bg-transparent"
      : "bg-transparent";

  const textClass =
    variant === "primary"
      ? "text-white font-semibold"
      : "text-primary-500 font-semibold";

  const fontSize =
    size === "sm" ? "text-sm" : size === "lg" ? "text-lg" : "text-base";

  const iconColor = variant === "primary" ? "white" : "#7C3AED";
  const iconSize = size === "sm" ? 14 : size === "lg" ? 20 : 16;

  return (
    <TouchableOpacity
      className={`${base} ${sizeClass} ${variantClass} ${
        disabled || loading ? "opacity-50" : ""
      } ${className ?? ""}`}
      disabled={disabled || loading}
      {...rest}
    >
      {loading ? (
        <ActivityIndicator size="small" color={iconColor} />
      ) : leftIcon ? (
        <Ionicons name={leftIcon} size={iconSize} color={iconColor} />
      ) : null}
      <Text className={`${textClass} ${fontSize}`}>{label}</Text>
    </TouchableOpacity>
  );
}
