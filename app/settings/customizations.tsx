import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import {
  ChevronLeft,
  Palette,
  Type,
  ChevronRight,
  Vibrate,
} from "lucide-react-native";
import { useRouter } from "expo-router";
import { useTheme } from "@/contexts/ThemeContext";
import React from "react";

export default function Customizations() {
  const router = useRouter();
  const { colors, theme, customColors, fontFamily } = useTheme();

  const SettingItem = ({
    icon: Icon,
    title,
    subtitle,
    onPress,
    showArrow = true,
  }: {
    icon: any;
    title: string;
    subtitle?: string;
    onPress?: () => void;
    showArrow?: boolean;
  }) => (
    <TouchableOpacity
      className="flex-row items-center px-4 py-4 mb-2 rounded-xl"
      style={{ backgroundColor: colors.cardBackground }}
      onPress={onPress}
    >
      <View
        className="w-10 h-10 rounded-full items-center justify-center mr-3"
        style={{ backgroundColor: colors.primary }}
      >
        <Icon size={20} color={colors.background} />
      </View>
      <View className="flex-1">
        <Text className="text-body font-medium" style={{ color: colors.text }}>
          {title}
        </Text>
        {subtitle && (
          <Text
            className="text-subhead mt-1"
            style={{ color: colors.textSecondary }}
          >
            {subtitle}
          </Text>
        )}
      </View>
      {showArrow && <ChevronRight size={20} color={colors.textSecondary} />}
    </TouchableOpacity>
  );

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
                router.push("/settings");
              }
            }}
          >
            <ChevronLeft size={24} color={colors.text} />
          </TouchableOpacity>
          <Text
            className="text-headline font-semibold"
            style={{ color: colors.text }}
          >
            Customizations
          </Text>
          <View className="w-6" />
        </View>

        {/* Customization Options */}
        <View className="px-4 mb-6">
          <Text
            className="text-title2 font-bold mb-4"
            style={{ color: colors.text }}
          >
            Appearance
          </Text>
          <SettingItem
            icon={Palette}
            title="Color Customization"
            subtitle={`${Object.keys(customColors).length} colors customized`}
            onPress={() => {
              console.log(
                "Color Customization pressed - navigating to colorCustomization",
              );
              router.push("/settings/colorCustomization");
            }}
          />
          <SettingItem
            icon={Type}
            title="Font Customization"
            subtitle={`Current: ${fontFamily}`}
            onPress={() => {
              console.log(
                "Font Customization pressed - navigating to fontCustomization",
              );
              router.push("/settings/fontCustomization");
            }}
          />
          <SettingItem
            icon={Vibrate}
            title="Haptic Feedback"
            subtitle="Test and customize haptic responses"
            onPress={() => {
              console.log(
                "Haptic Feedback pressed - navigating to hapticCustomization",
              );
              router.push("/settings/hapticCustomization");
            }}
          />
        </View>

        {/* Bottom spacing */}
        <View className="h-8" />
      </ScrollView>
    </SafeAreaView>
  );
}
