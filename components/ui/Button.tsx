import React from "react";
import { TouchableOpacity, Text, View, ActivityIndicator } from "react-native";
import { useTheme } from "@/contexts/ThemeContext";
import { LucideIcon } from "lucide-react-native";

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: "primary" | "secondary" | "outline";
  size?: "small" | "medium" | "large";
  disabled?: boolean;
  loading?: boolean;
  icon?: LucideIcon;
  iconPosition?: "left" | "right";
  fullWidth?: boolean;
  className?: string;
}

export default function Button({
  title,
  onPress,
  variant = "primary",
  size = "medium",
  disabled = false,
  loading = false,
  icon: Icon,
  iconPosition = "left",
  fullWidth = true,
  className = "",
}: ButtonProps) {
  const { colors } = useTheme();

  // Size configurations
  const sizeConfig = {
    small: {
      container: "py-3 px-6",
      text: "text-subhead font-medium",
      iconSize: 16,
    },
    medium: {
      container: "py-4 px-8",
      text: "text-body font-semibold",
      iconSize: 18,
    },
    large: {
      container: "py-6 px-8",
      text: "text-lg font-bold",
      iconSize: 20,
    },
  };

  // Variant configurations
  const variantConfig = {
    primary: {
      container: { backgroundColor: colors.primary },
      text: { color: colors.background },
      iconColor: colors.background,
    },
    secondary: {
      container: { backgroundColor: colors.cardBackground },
      text: { color: colors.text },
      iconColor: colors.text,
    },
    outline: {
      container: {
        backgroundColor: "transparent",
        borderWidth: 1,
        borderColor: colors.border,
      },
      text: { color: colors.text },
      iconColor: colors.text,
    },
  };

  const currentSize = sizeConfig[size];
  const currentVariant = variantConfig[variant];
  const opacity = disabled || loading ? 0.6 : 1;

  return (
    <TouchableOpacity
      className={`${
        fullWidth ? "w-full" : ""
      } ${currentSize.container} rounded-xl items-center justify-center ${className}`}
      style={{
        ...currentVariant.container,
        opacity,
      }}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
    >
      {loading ? (
        <ActivityIndicator size="small" color={currentVariant.iconColor} />
      ) : (
        <View className="flex-row items-center">
          {Icon && iconPosition === "left" && (
            <Icon
              size={currentSize.iconSize}
              color={currentVariant.iconColor}
              style={{ marginRight: 8 }}
            />
          )}
          <Text className={currentSize.text} style={currentVariant.text}>
            {title}
          </Text>
          {Icon && iconPosition === "right" && (
            <Icon
              size={currentSize.iconSize}
              color={currentVariant.iconColor}
              style={{ marginLeft: 8 }}
            />
          )}
        </View>
      )}
    </TouchableOpacity>
  );
}
