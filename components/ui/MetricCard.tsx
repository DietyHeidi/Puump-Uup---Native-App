import { View, Text } from "react-native";
import { LucideIcon } from "lucide-react-native";
import { useTheme } from "@/contexts/ThemeContext";
import React from "react";

interface MetricCardProps {
  title?: string;
  value?: string;
  unit?: string;
  icon?: LucideIcon;
  iconColor?: string;
  children?: React.ReactNode;
  width?: string;
}

export default function MetricCard({
  title = "Metric",
  value = "0",
  unit = "",
  icon: Icon,
  iconColor,
  children,
  width = "w-[48%]",
}: MetricCardProps) {
  const { colors } = useTheme();

  return (
    <View
      className={`${width} rounded-xl p-3 mb-3`}
      style={{ backgroundColor: colors.cardBackground }}
    >
      <View className="flex-row justify-between items-start mb-2">
        <View>
          <Text
            className="text-title1 font-bold"
            style={{ color: colors.text }}
          >
            {value}
          </Text>
          <Text
            className="text-caption"
            style={{ color: colors.textSecondary }}
          >
            {unit}
          </Text>
        </View>
        {Icon && <Icon size={20} color={iconColor || colors.primary} />}
      </View>
      {children}
    </View>
  );
}
