import { View, Text, Dimensions, TouchableOpacity } from "react-native";
import { useTheme } from "@/contexts/ThemeContext";
import { useProgressSlider } from "@/hooks/useProgressSlider";
import React from "react";

interface ProgressSliderProps {
  title?: string;
  icon?: React.ReactNode;
  value?: number;
  onValueChange?: (value: number) => void;
  unit?: string;
  color?: string;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  showLabels?: boolean;
  width?: number;
}

export default function ProgressSlider({
  title = "Progress",
  icon,
  value = 50,
  onValueChange,
  unit = "%",
  color,
  min = 0,
  max = 100,
  step = 1,
  disabled = false,
  showLabels = true,
  width,
}: ProgressSliderProps) {
  const { colors } = useTheme();
  const screenWidth = Dimensions.get("window").width;
  const sliderWidth = width || screenWidth - 80; // Account for padding
  const sliderColor = color || colors.primary;

  const {
    value: currentValue,
    progressPercentage,
    panResponder,
  } = useProgressSlider({
    initialValue: value,
    min,
    max,
    step,
    disabled,
    onValueChange,
    sliderWidth,
  });

  // Use the current value from the hook for all displays
  const displayValue = currentValue;

  return (
    <View className="mb-6" style={{ backgroundColor: colors.background }}>
      {/* Header with icon and title */}
      {(title || icon) && (
        <View className="flex-row items-center mb-4">
          {icon && (
            <View
              className="w-12 h-12 rounded-full mr-4 items-center justify-center"
              style={{ backgroundColor: sliderColor }}
            >
              {icon}
            </View>
          )}
          <View className="flex-1">
            <Text
              className="text-lg font-bold"
              style={{ color: disabled ? colors.textMuted : colors.text }}
            >
              {title}
            </Text>
            <Text className="text-sm" style={{ color: colors.textSecondary }}>
              Current: {displayValue}
              {unit}
            </Text>
          </View>
          <View className="items-end">
            <Text
              className="text-2xl font-bold"
              style={{ color: disabled ? colors.textMuted : sliderColor }}
            >
              {displayValue}
            </Text>
            <Text className="text-xs" style={{ color: colors.textSecondary }}>
              {unit}
            </Text>
          </View>
        </View>
      )}

      {/* Progress Slider */}
      <View className="relative">
        {/* Scale Lines */}
        <View
          className="flex-row justify-between items-center"
          style={{ width: sliderWidth }}
        >
          {Array.from({ length: 21 }).map((_, index) => {
            const linePosition = (index / 20) * 100;
            const isActive = linePosition <= progressPercentage;
            const isMajorLine = index % 5 === 0; // Every 5th line is major

            return (
              <View
                key={index}
                className="items-center"
                style={{
                  height: isMajorLine ? 16 : 12,
                  width: 2,
                  backgroundColor: isActive
                    ? disabled
                      ? colors.textMuted
                      : sliderColor
                    : disabled
                      ? colors.textMuted
                      : colors.border,
                  borderRadius: 1,
                }}
              />
            );
          })}
        </View>

        {/* Slider Thumb */}
        <TouchableOpacity
          className="absolute w-6 h-6 rounded-full border-2 border-white"
          style={{
            backgroundColor: disabled ? colors.textMuted : sliderColor,
            left: (progressPercentage / 100) * sliderWidth - 12,
            top: -13,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: disabled ? 0.1 : 0.25,
            shadowRadius: 4,
            elevation: disabled ? 2 : 5,
          }}
          disabled={disabled}
          activeOpacity={0.8}
        />

        {/* Touch Area */}
        <View
          className="absolute h-8 -top-8"
          style={{ width: sliderWidth }}
          {...panResponder.panHandlers}
        />
      </View>

      {/* Min/Max Labels */}
      {showLabels && (
        <View className="flex-row justify-between mt-2">
          <Text className="text-xs" style={{ color: colors.textMuted }}>
            {min}
            {unit}
          </Text>
          <Text className="text-xs" style={{ color: colors.textMuted }}>
            {max}
            {unit}
          </Text>
        </View>
      )}
    </View>
  );
}
