import React from "react";
import { View, Text, TouchableOpacity, Alert } from "react-native";
import * as Haptics from "expo-haptics";
import { useTheme } from "@/contexts/ThemeContext";
import { Vibrate, Zap, Bell, AlertTriangle } from "lucide-react-native";

export default function ExpoComponentsShowcase() {
  const { colors } = useTheme();

  const hapticButtons = [
    {
      title: "Light Impact",
      subtitle: "Subtle feedback",
      icon: Vibrate,
      onPress: () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light),
      color: colors.primary,
    },
    {
      title: "Medium Impact",
      subtitle: "Moderate feedback",
      icon: Zap,
      onPress: () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium),
      color: "#FF6B6B",
    },
    {
      title: "Heavy Impact",
      subtitle: "Strong feedback",
      icon: AlertTriangle,
      onPress: () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy),
      color: "#FF4757",
    },
    {
      title: "Selection",
      subtitle: "UI selection",
      icon: Bell,
      onPress: () => Haptics.selectionAsync(),
      color: "#5352ED",
    },
    {
      title: "Success",
      subtitle: "Positive feedback",
      icon: Zap,
      onPress: () =>
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success),
      color: "#2ED573",
    },
    {
      title: "Warning",
      subtitle: "Caution feedback",
      icon: AlertTriangle,
      onPress: () =>
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning),
      color: "#FFA502",
    },
    {
      title: "Error",
      subtitle: "Negative feedback",
      icon: AlertTriangle,
      onPress: () =>
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error),
      color: "#FF3742",
    },
  ];

  const handleHapticPress = async (
    hapticFunction: () => Promise<void>,
    title: string,
  ) => {
    try {
      await hapticFunction();
      console.log(`${title} haptic triggered successfully`);
    } catch (error) {
      console.log(`${title} haptic failed:`, error);
      Alert.alert(
        "Haptic Error",
        "Haptic feedback not available on this device",
      );
    }
  };

  return (
    <View className="px-4 py-6" style={{ backgroundColor: colors.background }}>
      <Text className="text-2xl font-bold mb-2" style={{ color: colors.text }}>
        Expo Haptics
      </Text>
      <Text className="text-base mb-6" style={{ color: colors.textSecondary }}>
        Tap buttons to experience different haptic feedback types
      </Text>

      <View className="space-y-3">
        {hapticButtons.map((button, index) => {
          const IconComponent = button.icon;
          return (
            <TouchableOpacity
              key={index}
              className="flex-row items-center p-4 rounded-xl"
              style={{
                backgroundColor: colors.cardBackground,
                borderWidth: 1,
                borderColor: colors.border,
              }}
              onPress={() => handleHapticPress(button.onPress, button.title)}
              activeOpacity={0.7}
            >
              <View
                className="w-12 h-12 rounded-full items-center justify-center mr-4"
                style={{ backgroundColor: button.color + "20" }}
              >
                <IconComponent size={24} color={button.color} />
              </View>
              <View className="flex-1">
                <Text
                  className="text-lg font-semibold"
                  style={{ color: colors.text }}
                >
                  {button.title}
                </Text>
                <Text
                  className="text-sm"
                  style={{ color: colors.textSecondary }}
                >
                  {button.subtitle}
                </Text>
              </View>
              <View
                className="w-8 h-8 rounded-full items-center justify-center"
                style={{ backgroundColor: button.color + "15" }}
              >
                <View
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: button.color }}
                />
              </View>
            </TouchableOpacity>
          );
        })}
      </View>

      <View
        className="mt-6 p-4 rounded-xl"
        style={{
          backgroundColor: colors.cardBackground,
          borderWidth: 1,
          borderColor: colors.border,
        }}
      >
        <Text
          className="text-sm font-medium mb-2"
          style={{ color: colors.text }}
        >
          About Haptic Feedback
        </Text>
        <Text
          className="text-xs leading-5"
          style={{ color: colors.textSecondary }}
        >
          Haptic feedback provides tactile responses to user interactions.
          Different types of feedback help users understand the result of their
          actions and improve the overall user experience.
        </Text>
      </View>
    </View>
  );
}
