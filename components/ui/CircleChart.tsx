import React from "react";
import { View } from "react-native";
import Svg, { Circle } from "react-native-svg";
import { useTheme } from "@/contexts/ThemeContext";

interface CircleChartProps {
  size?: number;
  goal?: number; // 0-100 - represents the user's goal (full circle)
  actual?: number; // 0-100 - represents the actual result (top ring)
  strokeWidth?: number;
  actualStrokeWidth?: number; // Separate stroke width for the actual progress ring
  backgroundColor?: string;
  goalColor?: string;
  actualColor?: string;
  // Legacy props for backward compatibility
  progress?: number;
  dummyData?: number;
}

export default function CircleChart({
  size = 48,
  goal = 100,
  actual = 0,
  strokeWidth = 8,
  actualStrokeWidth = 8, // Default to bigger stroke for actual progress
  backgroundColor,
  goalColor,
  actualColor,
  // Legacy support
  progress,
  dummyData,
}: CircleChartProps) {
  const { colors } = useTheme();

  // Use legacy props if new props aren't provided
  const goalValue = progress !== undefined ? progress : goal;
  const actualValue = dummyData !== undefined ? dummyData : actual;

  const radius = (size - Math.max(strokeWidth, actualStrokeWidth)) / 2;
  const circumference = 2 * Math.PI * radius;

  // Calculate stroke dash offsets for both rings
  const goalStrokeDashoffset =
    circumference - (goalValue / 100) * circumference;
  const actualStrokeDashoffset =
    circumference - (actualValue / 100) * circumference;

  // Colors with theme fallbacks - using theme colors
  const bgColor = backgroundColor || colors.border;
  const goalRingColor = goalColor || colors.textSecondary; // Theme secondary color for goal
  const actualRingColor = actualColor || colors.primary; // Theme primary color for actual

  return (
    <View style={{ width: size, height: size }}>
      <Svg width={size} height={size}>
        {/* Goal circle (full circle background) */}
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={goalRingColor}
          strokeWidth={strokeWidth}
          fill="transparent"
          strokeDasharray={circumference}
          strokeDashoffset={goalStrokeDashoffset}
          strokeLinecap="round"
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          opacity={1}
        />

        {/* Actual result ring (top ring element) */}
        {actualValue > 0 && (
          <Circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={actualRingColor}
            strokeWidth={actualStrokeWidth}
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={actualStrokeDashoffset}
            transform={`rotate(-90 ${size / 2} ${size / 2})`}
          />
        )}
      </Svg>
    </View>
  );
}
