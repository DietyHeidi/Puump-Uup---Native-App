import { View, Text, TouchableOpacity } from "react-native";
import { TrendingUp } from "lucide-react-native";
import { useTheme } from "@/contexts/ThemeContext";
import React from "react";

interface ProgressCardProps {
  emoji?: string;
  title?: string;
  subtitle?: string;
  onPlayPress?: () => void;
  backgroundColor?: string;
}

export default function ProgressCard({
  emoji = "🏃",
  title = "Running 7 days",
  subtitle = "1 Days • 8 KM • 1h:12m:34s",
  onPlayPress,
  backgroundColor,
}: ProgressCardProps) {
  const { colors } = useTheme();

  return (
    <View
      className="mx-4 mb-6 rounded-xl p-4"
      style={{ backgroundColor: backgroundColor || colors.cardBackground }}
    >
      <View className="flex-row items-center justify-between">
        <View className="flex-row items-center flex-1">
          <View className="flex-1">
            <Text
              className="text-base font-bold mb-1"
              style={{ color: colors.text }}
            >
              {title}
            </Text>
            <Text className="text-sm" style={{ color: colors.textSecondary }}>
              {subtitle}
            </Text>
          </View>
        </View>
        <TouchableOpacity
          className="w-8 h-8 rounded-lg items-center justify-center"
          style={{ backgroundColor: colors.primary }}
          onPress={onPlayPress}
        >
          <TrendingUp size={16} color={colors.background} />
        </TouchableOpacity>
      </View>
    </View>
  );
}
