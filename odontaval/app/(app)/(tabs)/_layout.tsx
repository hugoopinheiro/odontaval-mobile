import React from "react";
import "../../../global.css";
import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { View, Text } from "react-native";

function TabIcon({
  name,
  focused,
  label,
}: {
  name: keyof typeof Ionicons.glyphMap;
  focused: boolean;
  label: string;
}) {
  return (
    <View className="items-center justify-center pt-1" style={{ gap: 3 }}>
      <Ionicons
        name={name}
        size={22}
        color={focused ? "#7C3AED" : "#9CA3AF"}
      />
      <Text
        style={{
          fontSize: 11,
          fontWeight: focused ? "600" : "400",
          color: focused ? "#7C3AED" : "#9CA3AF",
        }}
      >
        {label}
      </Text>
    </View>
  );
}

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          height: 68,
          paddingBottom: 8,
          paddingTop: 4,
          borderTopWidth: 1,
          borderTopColor: "#E5E7EB",
          backgroundColor: "white",
          elevation: 8,
          shadowColor: "#000",
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.06,
          shadowRadius: 8,
        },
        tabBarIconStyle: {
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
        },
      }}
    >
      <Tabs.Screen
        name="avaliacoes"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon
              name={focused ? "clipboard" : "clipboard-outline"}
              focused={focused}
              label="Avaliações"
            />
          ),
        }}
      />
      <Tabs.Screen
        name="relatorios"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon
              name={focused ? "bar-chart" : "bar-chart-outline"}
              focused={focused}
              label="Relatórios"
            />
          ),
        }}
      />
      <Tabs.Screen
        name="mais"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon
              name="ellipsis-horizontal"
              focused={focused}
              label="Mais"
            />
          ),
        }}
      />
    </Tabs>
  );
}
