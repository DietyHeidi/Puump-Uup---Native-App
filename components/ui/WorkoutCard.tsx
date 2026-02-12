import { View, Text, TouchableOpacity, Image } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useTheme } from "@/contexts/ThemeContext";
import React from "react";

interface WorkoutCardProps {
  title?: string;
  subtitle?: string;
  rating?: number;
  imageUrl?: string;
  onPress?: () => void;
  backgroundColor?: string;
}

export default function WorkoutCard({
  title = "Full Body workout",
  subtitle = "24 Task",
  rating = 4.9,
  imageUrl,
  onPress,
  backgroundColor,
}: WorkoutCardProps) {
  const { colors } = useTheme();

  return (
    <View
      className="mx-4 flex-1"
      style={{ backgroundColor: colors.background }}
    >
      <TouchableOpacity
        className="rounded-xl overflow-hidden flex-1"
        style={{ backgroundColor: backgroundColor || colors.cardBackground }}
        onPress={onPress}
        activeOpacity={0.8}
      >
        <View className="bg-gray-600 relative flex-1">
          {/* Workout Image */}
          {imageUrl ? (
            <Image
              source={{ uri: imageUrl }}
              className="w-full flex-1"
              resizeMode="cover"
            />
          ) : (
            <View className="w-full flex-1 bg-gray-600" />
          )}

          {/* Gradient Overlay */}
          <LinearGradient
            colors={[
              "rgba(0,0,0,0)",
              "rgba(0,0,0,0.2)",
              "rgba(0,0,0,0.5)",
              "rgba(0,0,0,0.7)",
            ]}
            locations={[0, 0.4, 0.7, 1]}
            className="absolute bottom-0 left-0 right-0"
            style={{ height: 80 }}
          />

          {/* Rating Overlay */}
          <View
            className="absolute top-4 left-4 px-2 py-1 rounded-lg flex-row items-center"
            style={{ backgroundColor: colors.overlay }}
          >
            <Text className="text-xs mr-1" style={{ color: colors.primary }}>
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

        <View className="p-4">
          <Text
            className="text-lg font-bold mb-1"
            style={{ color: colors.text }}
          >
            {title}
          </Text>
          <Text className="text-sm" style={{ color: colors.textSecondary }}>
            {subtitle}
          </Text>
        </View>
      </TouchableOpacity>
    </View>
  );
}
