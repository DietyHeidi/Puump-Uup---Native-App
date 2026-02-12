import React, { useState } from "react";
import { TextInput as RNTextInput, View, Text } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useTheme } from "@/contexts/ThemeContext";

interface TextInputProps {
  placeholder?: string;
  value?: string;
  onChangeText?: (text: string) => void;
  label?: string;
  error?: string;
  disabled?: boolean;
  multiline?: boolean;
  secureTextEntry?: boolean;
  keyboardType?: "default" | "email-address" | "numeric" | "phone-pad";
  autoCapitalize?: "none" | "sentences" | "words" | "characters";
  state?: "default" | "active" | "error" | "disabled" | "success";
  layeredBorders?: boolean;
  borderVariant?: "subtle" | "bold" | "neon" | "gradient";
  gradientBorder?: boolean;
}

export default function TextInput({
  placeholder = "Enter text...",
  value,
  onChangeText,
  label,
  error,
  disabled = false,
  multiline = false,
  secureTextEntry = false,
  keyboardType = "default",
  autoCapitalize = "sentences",
  state = "default",
  layeredBorders = false,
  borderVariant = "subtle",
  gradientBorder = false,
}: TextInputProps) {
  const { colors } = useTheme();
  const [isFocused, setIsFocused] = useState(false);

  // Determine the current state
  const currentState = disabled ? "disabled" : error ? "error" : state;
  const isActive = isFocused || currentState === "active";

  // Use a specific darker color for gradient start
  const getDarkerAccentColor = (color: string) => {
    return "#1B5E20"; // Dark green color
  };

  // Layered border styling
  const getLayeredBorderStyles = () => {
    if (!layeredBorders) return null;

    const baseStyles = {
      position: "absolute" as const,
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      borderRadius: 0,
    };

    switch (borderVariant) {
      case "bold":
        return {
          outer: {
            ...baseStyles,
            borderWidth: 3,
            borderColor:
              currentState === "error"
                ? "#EF4444"
                : currentState === "success"
                  ? "#10B981"
                  : isActive
                    ? colors.primary
                    : colors.border,
          },
          middle: {
            ...baseStyles,
            top: 2,
            left: 2,
            right: 2,
            bottom: 2,
            borderWidth: 2,
            borderColor: colors.background,
          },
          inner: {
            ...baseStyles,
            top: 4,
            left: 4,
            right: 4,
            bottom: 4,
            borderWidth: 1,
            borderColor:
              currentState === "error"
                ? "#FCA5A5"
                : currentState === "success"
                  ? "#6EE7B7"
                  : isActive
                    ? colors.primary + "40"
                    : colors.border + "60",
          },
        };
      case "neon":
        return {
          outer: {
            ...baseStyles,
            borderWidth: 2,
            borderColor:
              currentState === "error"
                ? "#EF4444"
                : currentState === "success"
                  ? "#10B981"
                  : isActive
                    ? colors.primary
                    : colors.border,
            shadowColor:
              currentState === "error"
                ? "#EF4444"
                : currentState === "success"
                  ? "#10B981"
                  : isActive
                    ? colors.primary
                    : "transparent",
            shadowOffset: { width: 0, height: 0 },
            shadowOpacity: 0.5,
            shadowRadius: 8,
            elevation: 8,
          },
          middle: {
            ...baseStyles,
            top: 1,
            left: 1,
            right: 1,
            bottom: 1,
            borderWidth: 1,
            borderColor: colors.background,
          },
        };
      case "gradient":
        return {
          outer: {
            ...baseStyles,
            borderWidth: 2,
            borderColor:
              currentState === "error"
                ? "#EF4444"
                : currentState === "success"
                  ? "#10B981"
                  : isActive
                    ? colors.primary
                    : colors.border,
          },
          middle: {
            ...baseStyles,
            top: 1,
            left: 1,
            right: 1,
            bottom: 1,
            borderWidth: 1,
            borderColor:
              currentState === "error"
                ? "#FEE2E2"
                : currentState === "success"
                  ? "#D1FAE5"
                  : isActive
                    ? colors.primary + "20"
                    : colors.cardBackground,
          },
        };
      default: // subtle
        return {
          outer: {
            ...baseStyles,
            borderWidth: 1,
            borderColor:
              currentState === "error"
                ? "#EF4444"
                : currentState === "success"
                  ? "#10B981"
                  : isActive
                    ? colors.primary
                    : colors.border,
          },
          inner: {
            ...baseStyles,
            top: 1,
            left: 1,
            right: 1,
            bottom: 1,
            borderWidth: 1,
            borderColor:
              currentState === "error"
                ? "#FEE2E2"
                : currentState === "success"
                  ? "#ECFDF5"
                  : isActive
                    ? colors.primary + "10"
                    : colors.cardBackground,
          },
        };
    }
  };

  // State-based styling for regular borders
  const getStateStyles = () => {
    if (layeredBorders) {
      return {
        borderWidth: 0,
        backgroundColor: colors.background,
      };
    }

    switch (currentState) {
      case "error":
        return {
          borderColor: "#EF4444",
          backgroundColor: colors.background,
        };
      case "success":
        return {
          borderColor: "#10B981",
          backgroundColor: colors.background,
        };
      case "disabled":
        return {
          borderColor: colors.border,
          backgroundColor: colors.cardBackground,
          opacity: 0.6,
        };
      case "active":
        return {
          borderColor: colors.primary,
          backgroundColor: colors.background,
        };
      default:
        return {
          borderColor: isActive ? colors.primary : colors.border,
          backgroundColor: colors.background,
        };
    }
  };

  const stateStyles = getStateStyles();
  const layeredStyles = getLayeredBorderStyles();

  return (
    <View className="w-full">
      {label && (
        <Text
          className="text-subhead font-medium mb-2"
          style={{ color: colors.text }}
        >
          {label}
        </Text>
      )}
      <View className="relative">
        {/* Layered Borders */}
        {layeredBorders && layeredStyles && (
          <>
            {layeredStyles.outer && <View style={layeredStyles.outer} />}
            {layeredStyles.middle && <View style={layeredStyles.middle} />}
            {layeredStyles.inner && <View style={layeredStyles.inner} />}
          </>
        )}

        {/* Gradient Border for Active State */}
        {gradientBorder && isActive && !layeredBorders && (
          <LinearGradient
            colors={[getDarkerAccentColor(colors.primary), colors.primary]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            className="absolute inset-0 z-0"
            style={{ padding: 2 }}
          >
            <View
              className="flex-1"
              style={{ backgroundColor: colors.background }}
            />
          </LinearGradient>
        )}

        {/* Input Container */}
        <View
          className={`${layeredBorders ? "" : gradientBorder && isActive ? "border-0" : "border-2"} px-4 ${
            multiline ? "py-4" : "py-4"
          } transition-colors relative z-10`}
          style={
            gradientBorder && isActive
              ? { backgroundColor: colors.background }
              : stateStyles
          }
        >
          <RNTextInput
            className={`text-body ${multiline ? "min-h-[80px]" : ""}`}
            style={{
              color: colors.text,
              textAlignVertical: multiline ? "top" : "center",
            }}
            placeholder={placeholder}
            placeholderTextColor={colors.textMuted}
            value={value}
            onChangeText={onChangeText}
            editable={!disabled}
            multiline={multiline}
            secureTextEntry={secureTextEntry}
            keyboardType={keyboardType}
            autoCapitalize={autoCapitalize}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
          />
        </View>
      </View>
      {error && (
        <Text className="text-footnote mt-2" style={{ color: "#EF4444" }}>
          {error}
        </Text>
      )}
    </View>
  );
}
