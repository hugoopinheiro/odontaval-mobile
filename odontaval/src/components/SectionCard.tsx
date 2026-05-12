import React from "react";
import { View, Text } from "react-native";

interface Props {
  title?: string;
  children: React.ReactNode;
  className?: string;
}

export function SectionCard({ title, children, className }: Props) {
  return (
    <View className={`bg-white rounded-xl border border-gray-100 p-4 mb-3 shadow-sm ${className ?? ""}`}>
      {title && (
        <Text className="text-primary-600 font-semibold text-sm mb-3 uppercase tracking-wide">
          {title}
        </Text>
      )}
      {children}
    </View>
  );
}
