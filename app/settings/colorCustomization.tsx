import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Modal,
  Dimensions,
  PanResponder,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import {
  ChevronLeft,
  Palette,
  RotateCcw,
  Square,
  Type,
  Layers,
  Minus,
} from "lucide-react-native";
import { useRouter } from "expo-router";
import { useTheme } from "@/contexts/ThemeContext";
import React, { useState, useRef } from "react";

type ColorGroup = {
  key: keyof typeof colors;
  name: string;
  description: string;
  icon: any;
  examples: string[];
};

export default function ColorCustomization() {
  const router = useRouter();
  const {
    colors,
    theme,
    customColors,
    updateCustomColor,
    resetCustomColors,
    resetColorGroup,
  } = useTheme();
  const [showColorPickerDialog, setShowColorPickerDialog] = useState(false);
  const [currentColorGroup, setCurrentColorGroup] = useState<
    keyof typeof colors | null
  >(null);
  const [tempColor, setTempColor] = useState("#bbfd07");
  const [hue, setHue] = useState(0.25);
  const [saturation, setSaturation] = useState(1);
  const [brightness, setBrightness] = useState(0.98);

  const colorGroups: ColorGroup[] = [
    {
      key: "primary",
      name: "Primary/Accent",
      description: "Buttons, highlights, active states",
      icon: Palette,
      examples: ["Buttons", "Active tabs", "Highlights", "Progress indicators"],
    },
    {
      key: "background",
      name: "Background",
      description: "Main app background",
      icon: Square,
      examples: ["Screen backgrounds", "Main surfaces"],
    },
    {
      key: "cardBackground",
      name: "Card Background",
      description: "Cards, modals, secondary surfaces",
      icon: Layers,
      examples: ["Cards", "Modals", "Settings items", "Secondary surfaces"],
    },
    {
      key: "text",
      name: "Primary Text",
      description: "Main text content",
      icon: Type,
      examples: ["Headings", "Main text", "Labels"],
    },
    {
      key: "textSecondary",
      name: "Secondary Text",
      description: "Secondary text, subtitles",
      icon: Type,
      examples: ["Subtitles", "Descriptions", "Secondary labels"],
    },
    {
      key: "textMuted",
      name: "Muted Text",
      description: "Muted text, placeholders",
      icon: Type,
      examples: ["Placeholders", "Disabled text", "Hints"],
    },
    {
      key: "border",
      name: "Borders",
      description: "Borders, dividers, outlines",
      icon: Minus,
      examples: ["Card borders", "Dividers", "Input outlines"],
    },
    {
      key: "overlay",
      name: "Overlays",
      description: "Modal overlays, navigation backgrounds",
      icon: Layers,
      examples: ["Modal backgrounds", "Navigation overlays", "Backdrop"],
    },
  ];

  const getColorGroupPresets = (groupKey: keyof typeof colors) => {
    switch (groupKey) {
      case "background":
        return [
          { name: "White", color: "#FFFFFF" },
          { name: "Light Gray", color: "#F8F9FA" },
          { name: "Dark", color: "#0D0D0D" },
          { name: "Black", color: "#000000" },
          { name: "Blue Dark", color: "#1a1a2e" },
          { name: "Purple Dark", color: "#16213e" },
        ];
      case "cardBackground":
        return [
          { name: "Light Gray", color: "#F8F9FA" },
          { name: "White", color: "#FFFFFF" },
          { name: "Dark Gray", color: "#1C1C1E" },
          { name: "Darker", color: "#2C2C2E" },
          { name: "Blue Dark", color: "#0f3460" },
          { name: "Purple Dark", color: "#533483" },
        ];
      case "text":
      case "textSecondary":
      case "textMuted":
        return [
          { name: "Black", color: "#000000" },
          { name: "White", color: "#FFFFFF" },
          { name: "Gray Dark", color: "#374151" },
          { name: "Gray", color: "#6B7280" },
          { name: "Gray Light", color: "#9CA3AF" },
          { name: "Blue", color: "#1E40AF" },
        ];
      case "border":
        return [
          { name: "Light Gray", color: "#E5E7EB" },
          { name: "Gray", color: "#374151" },
          { name: "Dark Gray", color: "#4B5563" },
          { name: "Primary", color: colors.primary },
          { name: "Transparent", color: "rgba(0, 0, 0, 0.1)" },
        ];
      default:
        return [
          { name: "Green", color: "#bbfd07" },
          { name: "Blue", color: "#007AFF" },
          { name: "Purple", color: "#AF52DE" },
          { name: "Orange", color: "#FF9500" },
          { name: "Pink", color: "#FF2D92" },
          { name: "Red", color: "#FF3B30" },
        ];
    }
  };

  const openColorPicker = (colorGroupKey: keyof typeof colors) => {
    setCurrentColorGroup(colorGroupKey);
    const currentColor = colors[colorGroupKey];
    const rgb = hexToRgb(currentColor);
    if (rgb) {
      const hsv = rgbToHsv(rgb.r, rgb.g, rgb.b);
      setHue(hsv.h);
      setSaturation(hsv.s);
      setBrightness(hsv.v);
    }
    setTempColor(currentColor);
    setShowColorPickerDialog(true);
  };

  const resetAllColors = () => {
    resetCustomColors();
  };

  const resetSingleColorGroup = (colorGroupKey: keyof typeof colors) => {
    resetColorGroup(colorGroupKey);
  };

  // Convert HSV to RGB
  const hsvToRgb = (h: number, s: number, v: number) => {
    const c = v * s;
    const x = c * (1 - Math.abs(((h * 6) % 2) - 1));
    const m = v - c;
    let r = 0,
      g = 0,
      b = 0;

    if (h >= 0 && h < 1 / 6) {
      r = c;
      g = x;
      b = 0;
    } else if (h >= 1 / 6 && h < 2 / 6) {
      r = x;
      g = c;
      b = 0;
    } else if (h >= 2 / 6 && h < 3 / 6) {
      r = 0;
      g = c;
      b = x;
    } else if (h >= 3 / 6 && h < 4 / 6) {
      r = 0;
      g = x;
      b = c;
    } else if (h >= 4 / 6 && h < 5 / 6) {
      r = x;
      g = 0;
      b = c;
    } else {
      r = c;
      g = 0;
      b = x;
    }

    r = Math.round((r + m) * 255);
    g = Math.round((g + m) * 255);
    b = Math.round((b + m) * 255);

    return `#${r.toString(16).padStart(2, "0")}${g.toString(16).padStart(2, "0")}${b.toString(16).padStart(2, "0")}`;
  };

  // Update temp color when HSV values change
  React.useEffect(() => {
    setTempColor(hsvToRgb(hue, saturation, brightness));
  }, [hue, saturation, brightness]);

  // Helper functions for color conversion
  const hexToRgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result
      ? {
          r: parseInt(result[1], 16),
          g: parseInt(result[2], 16),
          b: parseInt(result[3], 16),
        }
      : null;
  };

  const rgbToHsv = (r: number, g: number, b: number) => {
    r /= 255;
    g /= 255;
    b /= 255;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const diff = max - min;
    const v = max;
    const s = max === 0 ? 0 : diff / max;
    let h = 0;

    if (diff !== 0) {
      if (max === r) {
        h = ((g - b) / diff) % 6;
      } else if (max === g) {
        h = (b - r) / diff + 2;
      } else {
        h = (r - g) / diff + 4;
      }
    }
    h /= 6;
    if (h < 0) h += 1;

    return { h, s, v };
  };

  const confirmColorSelection = () => {
    if (currentColorGroup) {
      updateCustomColor(currentColorGroup, tempColor);
    }
    setShowColorPickerDialog(false);
    setCurrentColorGroup(null);
  };

  const cancelColorSelection = () => {
    setShowColorPickerDialog(false);
    setCurrentColorGroup(null);
  };

  // Create pan responders for sliders
  const createSliderPanResponder = (
    setValue: (value: number) => void,
    sliderWidth: number,
  ) => {
    return PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderGrant: (evt) => {
        const { locationX } = evt.nativeEvent;
        const newValue = Math.max(0, Math.min(1, locationX / sliderWidth));
        setValue(newValue);
      },
      onPanResponderMove: (evt) => {
        const { locationX } = evt.nativeEvent;
        const newValue = Math.max(0, Math.min(1, locationX / sliderWidth));
        setValue(newValue);
      },
    });
  };

  // Create pan responder for 2D color area
  const createColorAreaPanResponder = () => {
    const colorAreaSize = Dimensions.get("window").width - 80;
    return PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderGrant: (evt) => {
        const { locationX, locationY } = evt.nativeEvent;
        const newSaturation = Math.max(
          0,
          Math.min(1, locationX / colorAreaSize),
        );
        const newBrightness = Math.max(
          0,
          Math.min(1, 1 - locationY / (colorAreaSize * 0.8)),
        );
        setSaturation(newSaturation);
        setBrightness(newBrightness);
      },
      onPanResponderMove: (evt) => {
        const { locationX, locationY } = evt.nativeEvent;
        const newSaturation = Math.max(
          0,
          Math.min(1, locationX / colorAreaSize),
        );
        const newBrightness = Math.max(
          0,
          Math.min(1, 1 - locationY / (colorAreaSize * 0.8)),
        );
        setSaturation(newSaturation);
        setBrightness(newBrightness);
      },
    });
  };

  const sliderWidth = Dimensions.get("window").width - 80;
  const colorAreaSize = Dimensions.get("window").width - 80;
  const huePanResponder = createSliderPanResponder(setHue, sliderWidth);
  const colorAreaPanResponder = createColorAreaPanResponder();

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
            Color Customization
          </Text>
          <TouchableOpacity
            onPress={resetAllColors}
            className="flex-row items-center px-3 py-1 rounded-full"
            style={{ backgroundColor: colors.cardBackground }}
          >
            <RotateCcw size={16} color={colors.text} />
            <Text className="text-xs ml-1" style={{ color: colors.text }}>
              Reset All
            </Text>
          </TouchableOpacity>
        </View>

        {/* Color Groups */}
        <View className="px-4">
          {colorGroups.map((group, index) => (
            <View
              key={index}
              className="mb-6 rounded-xl p-4"
              style={{ backgroundColor: colors.cardBackground }}
            >
              <View className="flex-row items-center justify-between mb-4">
                <View className="flex-row items-center flex-1">
                  <View
                    className="w-10 h-10 rounded-full mr-3 items-center justify-center"
                    style={{ backgroundColor: colors.primary }}
                  >
                    <group.icon size={20} color={colors.background} />
                  </View>
                  <View className="flex-1">
                    <Text
                      className="text-base font-bold"
                      style={{ color: colors.text }}
                    >
                      {group.name}
                    </Text>
                    <Text
                      className="text-sm"
                      style={{ color: colors.textSecondary }}
                    >
                      {group.description}
                    </Text>
                  </View>
                </View>
                <View className="flex-row items-center">
                  <View
                    className="w-10 h-10 rounded-lg border mr-3"
                    style={{
                      backgroundColor: colors[group.key],
                      borderColor: colors.border,
                    }}
                  />
                  {customColors[group.key] && (
                    <TouchableOpacity
                      onPress={() => resetSingleColorGroup(group.key)}
                      className="mr-3"
                    >
                      <RotateCcw size={18} color={colors.textSecondary} />
                    </TouchableOpacity>
                  )}
                </View>
              </View>

              {/* Examples */}
              <View className="mb-4">
                <Text
                  className="text-xs font-medium mb-2"
                  style={{ color: colors.textSecondary }}
                >
                  Used for:
                </Text>
                <View className="flex-row flex-wrap">
                  {group.examples.map((example, exampleIndex) => (
                    <View
                      key={exampleIndex}
                      className="px-2 py-1 rounded mr-2 mb-1"
                      style={{ backgroundColor: colors.background }}
                    >
                      <Text
                        className="text-xs"
                        style={{ color: colors.textMuted }}
                      >
                        {example}
                      </Text>
                    </View>
                  ))}
                </View>
              </View>

              {/* Quick preset colors */}
              <View className="mb-4">
                <Text
                  className="text-xs font-medium mb-2"
                  style={{ color: colors.textSecondary }}
                >
                  Quick Colors:
                </Text>
                <View className="flex-row flex-wrap">
                  {getColorGroupPresets(group.key).map(
                    (preset, presetIndex) => (
                      <TouchableOpacity
                        key={presetIndex}
                        className="w-8 h-8 rounded-lg mr-2 mb-2 border"
                        style={{
                          backgroundColor: preset.color,
                          borderColor:
                            colors[group.key] === preset.color
                              ? colors.text
                              : colors.border,
                          borderWidth:
                            colors[group.key] === preset.color ? 2 : 1,
                        }}
                        onPress={() =>
                          updateCustomColor(group.key, preset.color)
                        }
                      />
                    ),
                  )}
                </View>
              </View>

              {/* Custom Color Button */}
              <TouchableOpacity
                className="py-3 rounded-lg items-center"
                style={{ backgroundColor: colors.primary }}
                onPress={() => openColorPicker(group.key)}
              >
                <Text
                  className="font-medium"
                  style={{ color: colors.background }}
                >
                  Custom Color Picker
                </Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>

        {/* Bottom spacing */}
        <View className="h-8" />
      </ScrollView>

      {/* Color Picker Dialog */}
      <Modal
        visible={showColorPickerDialog}
        transparent={true}
        animationType="slide"
        presentationStyle="overFullScreen"
        onRequestClose={cancelColorSelection}
      >
        <View
          className="flex-1 justify-end"
          style={{ backgroundColor: "rgba(0, 0, 0, 0.5)" }}
        >
          <View
            className="rounded-t-3xl p-6 pb-8"
            style={{
              backgroundColor: colors.cardBackground,
              maxHeight: "85%",
              shadowColor: "#000",
              shadowOffset: { width: 0, height: -4 },
              shadowOpacity: 0.25,
              shadowRadius: 20,
              elevation: 20,
            }}
          >
            {/* Handle Bar */}
            <View className="items-center mb-4">
              <View
                className="w-12 h-1 rounded-full"
                style={{ backgroundColor: colors.textSecondary }}
              />
            </View>

            {/* Header */}
            <View className="flex-row justify-between items-center mb-6">
              <Text
                className="text-xl font-bold"
                style={{ color: colors.text }}
              >
                {currentColorGroup
                  ? colorGroups.find((g) => g.key === currentColorGroup)?.name
                  : "Choose Color"}
              </Text>
              <TouchableOpacity
                onPress={cancelColorSelection}
                className="w-8 h-8 rounded-full items-center justify-center"
                style={{ backgroundColor: colors.background }}
              >
                <Text
                  className="text-lg font-bold"
                  style={{ color: colors.textSecondary }}
                >
                  ✕
                </Text>
              </TouchableOpacity>
            </View>

            {/* Color Preview */}
            <View className="items-center mb-8">
              <View
                className="w-24 h-24 rounded-2xl border-4 mb-3"
                style={{
                  backgroundColor: tempColor,
                  borderColor: colors.border,
                  shadowColor: tempColor,
                  shadowOffset: { width: 0, height: 4 },
                  shadowOpacity: 0.3,
                  shadowRadius: 8,
                  elevation: 8,
                }}
              />
              <Text
                className="text-base font-mono font-bold"
                style={{ color: colors.text }}
              >
                {tempColor.toUpperCase()}
              </Text>
              {currentColorGroup && (
                <Text
                  className="text-sm mt-2 text-center px-4"
                  style={{ color: colors.textSecondary }}
                >
                  {
                    colorGroups.find((g) => g.key === currentColorGroup)
                      ?.description
                  }
                </Text>
              )}
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              {/* 2D Color Area */}
              <View className="mb-6">
                <Text
                  className="text-base font-semibold mb-3"
                  style={{ color: colors.text }}
                >
                  Color Spectrum
                </Text>
                <View
                  className="rounded-2xl overflow-hidden relative border-2"
                  style={{
                    width: colorAreaSize,
                    height: colorAreaSize * 0.8,
                    alignSelf: "center",
                    borderColor: colors.border,
                    shadowColor: "#000",
                    shadowOffset: { width: 0, height: 2 },
                    shadowOpacity: 0.1,
                    shadowRadius: 4,
                    elevation: 4,
                  }}
                >
                  {/* Base hue background */}
                  <View
                    className="absolute inset-0"
                    style={{ backgroundColor: hsvToRgb(hue, 1, 1) }}
                  />

                  {/* White to transparent gradient (saturation) */}
                  <View className="absolute inset-0">
                    {Array.from({ length: 20 }).map((_, i) => {
                      const saturationValue = i / 19;
                      return (
                        <View
                          key={i}
                          className="absolute top-0 bottom-0"
                          style={{
                            left: `${saturationValue * 100}%`,
                            width: `${100 / 19}%`,
                            backgroundColor: `rgba(255, 255, 255, ${1 - saturationValue})`,
                          }}
                        />
                      );
                    })}
                  </View>

                  {/* Black to transparent gradient (brightness) */}
                  <View className="absolute inset-0">
                    {Array.from({ length: 20 }).map((_, i) => {
                      const brightnessValue = 1 - i / 19;
                      return (
                        <View
                          key={i}
                          className="absolute left-0 right-0"
                          style={{
                            top: `${(1 - brightnessValue) * 100}%`,
                            height: `${100 / 19}%`,
                            backgroundColor: `rgba(0, 0, 0, ${1 - brightnessValue})`,
                          }}
                        />
                      );
                    })}
                  </View>

                  {/* Touch area */}
                  <View
                    className="absolute inset-0"
                    {...colorAreaPanResponder.panHandlers}
                  >
                    {/* Color picker indicator */}
                    <View
                      className="absolute w-8 h-8 border-4 border-white rounded-full"
                      style={{
                        left: saturation * colorAreaSize - 16,
                        top: (1 - brightness) * (colorAreaSize * 0.8) - 16,
                        backgroundColor: tempColor,
                        shadowColor: "#000",
                        shadowOffset: { width: 0, height: 2 },
                        shadowOpacity: 0.5,
                        shadowRadius: 4,
                        elevation: 8,
                      }}
                    />
                  </View>
                </View>
              </View>

              {/* Hue Slider */}
              <View className="mb-8">
                <Text
                  className="text-base font-semibold mb-3"
                  style={{ color: colors.text }}
                >
                  Hue
                </Text>
                <View
                  className="h-12 rounded-2xl overflow-hidden relative border-2"
                  style={{ borderColor: colors.border }}
                >
                  {/* Enhanced hue gradient with more segments */}
                  <View className="flex-row h-full">
                    {Array.from({ length: 12 }).map((_, i) => {
                      const hueValue = i / 12;
                      const color = hsvToRgb(hueValue, 1, 1);
                      return (
                        <View
                          key={i}
                          className="flex-1"
                          style={{ backgroundColor: color }}
                        />
                      );
                    })}
                  </View>
                  <View
                    className="absolute inset-0 justify-center"
                    {...huePanResponder.panHandlers}
                  >
                    <View
                      className="w-8 h-8 bg-white rounded-full border-3 border-gray-800 absolute"
                      style={{
                        left: hue * sliderWidth - 16,
                        shadowColor: "#000",
                        shadowOffset: { width: 0, height: 2 },
                        shadowOpacity: 0.5,
                        shadowRadius: 4,
                        elevation: 8,
                      }}
                    />
                  </View>
                </View>
              </View>
            </ScrollView>

            {/* Action Buttons */}
            <View
              className="flex-row pt-4 border-t"
              style={{ borderTopColor: colors.border, gap: 16 }}
            >
              <TouchableOpacity
                className="flex-1 py-4 rounded-2xl border-2"
                style={{
                  backgroundColor: colors.background,
                  borderColor: colors.border,
                }}
                onPress={cancelColorSelection}
              >
                <Text
                  className="text-center font-semibold text-base"
                  style={{ color: colors.text }}
                >
                  Cancel
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                className="flex-1 py-4 rounded-2xl"
                style={{
                  backgroundColor: tempColor,
                  shadowColor: tempColor,
                  shadowOffset: { width: 0, height: 4 },
                  shadowOpacity: 0.3,
                  shadowRadius: 8,
                  elevation: 8,
                }}
                onPress={confirmColorSelection}
              >
                <Text
                  className="text-center font-semibold text-base"
                  style={{ color: colors.background }}
                >
                  Apply Color
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
