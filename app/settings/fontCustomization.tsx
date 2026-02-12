import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { ChevronLeft, Type, RotateCcw, Check } from "lucide-react-native";
import { useRouter } from "expo-router";
import { useTheme } from "@/contexts/ThemeContext";
import { FontFamilies, FontFamilyKey } from "@/constants/Fonts";
import React from "react";

interface FontOption {
  key: FontFamilyKey;
  name: string;
  description: string;
  example: string;
}

const fontOptions: FontOption[] = [
  {
    key: "system",
    name: "System Default",
    description:
      "Uses your device's default font (SF Pro on iOS, Roboto on Android)",
    example: "The quick brown fox jumps over the lazy dog",
  },
  {
    key: "helveticaDisplayNow",
    name: "Helvetica Display Now Medium",
    description: "Modern, clean display font with excellent readability",
    example: "The quick brown fox jumps over the lazy dog",
  },
  {
    key: "mono",
    name: "Monospace",
    description: "Fixed-width font perfect for code and technical content",
    example: "The quick brown fox jumps over the lazy dog",
  },
  {
    key: "serif",
    name: "Serif",
    description: "Traditional font with decorative strokes, great for reading",
    example: "The quick brown fox jumps over the lazy dog",
  },
  {
    key: "sansSerif",
    name: "Sans Serif",
    description: "Clean, modern font without decorative strokes",
    example: "The quick brown fox jumps over the lazy dog",
  },
  {
    key: "cursive",
    name: "Cursive",
    description: "Handwriting-style font for a personal touch",
    example: "The quick brown fox jumps over the lazy dog",
  },
  {
    key: "fantasy",
    name: "Fantasy",
    description: "Decorative font for creative and artistic designs",
    example: "The quick brown fox jumps over the lazy dog",
  },
];

const getFontFamilyStyle = (fontKey: FontFamilyKey) => {
  switch (fontKey) {
    case "mono":
      return { fontFamily: "SpaceMono" };
    case "helveticaDisplayNow":
      return { fontFamily: "HelveticaDisplayNow-Medium" };
    case "serif":
      return { fontFamily: "serif" };
    case "sansSerif":
      return { fontFamily: "sans-serif" };
    case "cursive":
      return { fontFamily: "cursive" };
    case "fantasy":
      return { fontFamily: "fantasy" };
    default:
      return { fontFamily: "System" };
  }
};

export default function FontCustomization() {
  const router = useRouter();
  const { colors, theme, fontFamily, updateFontFamily, resetFontFamily } =
    useTheme();

  const handleFontSelect = (fontKey: FontFamilyKey) => {
    updateFontFamily(fontKey);
  };

  const handleReset = () => {
    resetFontFamily();
  };

  return (
    <SafeAreaView
      className="flex-1"
      style={{ backgroundColor: colors.background }}
    >
      <StatusBar style={theme === "dark" ? "light" : "dark"} />

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="flex-row items-center justify-between px-4 mt-6 mb-6">
          <TouchableOpacity onPress={() => router.back()}>
            <ChevronLeft size={24} color={colors.text} />
          </TouchableOpacity>
          <Text className="text-lg font-bold" style={{ color: colors.text }}>
            Font Customization
          </Text>
          <TouchableOpacity
            onPress={handleReset}
            className="flex-row items-center px-3 py-1 rounded-full"
            style={{ backgroundColor: colors.cardBackground }}
          >
            <RotateCcw size={16} color={colors.text} />
            <Text className="text-xs ml-1" style={{ color: colors.text }}>
              Reset
            </Text>
          </TouchableOpacity>
        </View>

        {/* Current Font Preview */}
        <View className="px-4 mb-6">
          <View
            className="rounded-xl p-4"
            style={{ backgroundColor: colors.cardBackground }}
          >
            <Text
              className="text-sm font-medium mb-2"
              style={{ color: colors.textSecondary }}
            >
              Current Font Preview
            </Text>
            <Text
              className="text-2xl font-bold mb-2"
              style={{ color: colors.text, ...getFontFamilyStyle(fontFamily) }}
            >
              VibeCoding Fitness
            </Text>
            <Text
              className="text-base mb-2"
              style={{ color: colors.text, ...getFontFamilyStyle(fontFamily) }}
            >
              Track your workouts and stay motivated
            </Text>
            <Text
              className="text-sm"
              style={{
                color: colors.textSecondary,
                ...getFontFamilyStyle(fontFamily),
              }}
            >
              The quick brown fox jumps over the lazy dog
            </Text>
          </View>
        </View>

        {/* Font Options */}
        <View className="px-4">
          <Text
            className="text-lg font-bold mb-4"
            style={{ color: colors.text }}
          >
            Choose Font Family
          </Text>

          {fontOptions.map((option, index) => (
            <TouchableOpacity
              key={option.key}
              className="mb-4 rounded-xl p-4"
              style={{ backgroundColor: colors.cardBackground }}
              onPress={() => handleFontSelect(option.key)}
            >
              <View className="flex-row items-center justify-between mb-3">
                <View className="flex-row items-center flex-1">
                  <View
                    className="w-10 h-10 rounded-full mr-3 items-center justify-center"
                    style={{ backgroundColor: colors.primary }}
                  >
                    <Type size={20} color={colors.background} />
                  </View>
                  <View className="flex-1">
                    <Text
                      className="text-base font-bold"
                      style={{ color: colors.text }}
                    >
                      {option.name}
                    </Text>
                    <Text
                      className="text-sm"
                      style={{ color: colors.textSecondary }}
                    >
                      {option.description}
                    </Text>
                  </View>
                </View>
                {fontFamily === option.key && (
                  <View
                    className="w-6 h-6 rounded-full items-center justify-center"
                    style={{ backgroundColor: colors.primary }}
                  >
                    <Check size={16} color={colors.background} />
                  </View>
                )}
              </View>

              {/* Font Preview */}
              <View
                className="rounded-lg p-3 border"
                style={{
                  backgroundColor: colors.background,
                  borderColor:
                    fontFamily === option.key ? colors.primary : colors.border,
                  borderWidth: fontFamily === option.key ? 2 : 1,
                }}
              >
                <Text
                  className="text-lg font-bold mb-1"
                  style={{
                    color: colors.text,
                    ...getFontFamilyStyle(option.key),
                  }}
                >
                  Sample Heading
                </Text>
                <Text
                  className="text-base mb-1"
                  style={{
                    color: colors.text,
                    ...getFontFamilyStyle(option.key),
                  }}
                >
                  Regular text content
                </Text>
                <Text
                  className="text-sm"
                  style={{
                    color: colors.textSecondary,
                    ...getFontFamilyStyle(option.key),
                  }}
                >
                  {option.example}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Bottom spacing */}
        <View className="h-8" />
      </ScrollView>
    </SafeAreaView>
  );
}
