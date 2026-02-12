import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { ChevronLeft } from "lucide-react-native";
import { useRouter } from "expo-router";
import { useTheme } from "@/contexts/ThemeContext";
import ExpoComponentsShowcase from "@/components/expo/ExpoComponentsShowcase";
import React from "react";

export default function HapticCustomization() {
  const router = useRouter();
  const { colors, theme } = useTheme();

  return (
    <SafeAreaView
      className="flex-1"
      style={{ backgroundColor: colors.background }}
    >
      <StatusBar style={theme === "dark" ? "light" : "dark"} />

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="flex-row items-center justify-between px-4 mt-6 mb-6">
          <TouchableOpacity
            onPress={() => {
              if (router.canGoBack()) {
                router.back();
              } else {
                router.push("/settings/customizations");
              }
            }}
          >
            <ChevronLeft size={24} color={colors.text} />
          </TouchableOpacity>
          <Text
            className="text-headline font-semibold"
            style={{ color: colors.text }}
          >
            Haptic Feedback
          </Text>
          <View className="w-6" />
        </View>

        {/* Haptic Showcase */}
        <ExpoComponentsShowcase />

        {/* Bottom spacing */}
        <View className="h-8" />
      </ScrollView>
    </SafeAreaView>
  );
}
