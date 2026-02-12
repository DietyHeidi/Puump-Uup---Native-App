import { View, Text, TouchableOpacity, Image } from "react-native";
import { useTheme } from "@/contexts/ThemeContext";
import React from "react";

interface CompactCardProps {
  title?: string;
  subtitle?: string;
  rating?: number;
  imageUrl?: string;
  onPress?: () => void;
  backgroundColor?: string;
}

export default function CompactCard({
  title = "Quick Workout",
  subtitle = "8 Tasks",
  rating = 4.8,
  imageUrl,
  onPress,
  backgroundColor,
}: CompactCardProps) {
  const { colors } = useTheme();

  return (
    <View className="flex-1" style={{ backgroundColor: colors.background }}>
      <TouchableOpacity
        className="flex-1 rounded-xl overflow-hidden"
        style={{ backgroundColor: backgroundColor || colors.cardBackground }}
        onPress={onPress}
        activeOpacity={0.8}
      >
        <View className="flex-1 bg-gray-600 relative">
          {/* Workout Image */}
          {imageUrl ? (
            <Image
              source={{ uri: imageUrl }}
              className="w-full h-full"
              resizeMode="cover"
            />
          ) : (
            <View className="w-full h-full bg-gray-600" />
          )}

          {/* Gradient Overlay */}
          <View className="absolute inset-0 bg-gradient-to-b from-transparent to-black/20" />

          {/* Rating Overlay */}
          <View
            className="absolute top-2 left-2 px-1.5 py-0.5 rounded-md flex-row items-center"
            style={{ backgroundColor: colors.overlay }}
          >
            <Text className="text-xs mr-0.5" style={{ color: colors.primary }}>
              ⭐
            </Text>
            <Text
              className="text-xs font-medium"
              style={{ color: colors.text }}
            >
              {rating}
            </Text>
          </View>
        </View>

        <View className="p-3">
          <Text
            className="text-sm font-bold mb-0.5"
            style={{ color: colors.text }}
          >
            {title}
          </Text>
          <Text className="text-xs" style={{ color: colors.textSecondary }}>
            {subtitle}
          </Text>
        </View>
      </TouchableOpacity>
    </View>
  );
}
