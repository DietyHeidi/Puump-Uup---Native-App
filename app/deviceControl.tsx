import {
  View,
  Text,
  TouchableOpacity,
  PanResponder,
  Dimensions,
  Animated,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { ChevronLeft, Bluetooth, Power, Zap } from "lucide-react-native";
import { useRouter } from "expo-router";
import { useTheme } from "@/contexts/ThemeContext";
import { Header } from "@/components/ui";
import React, { useState, useRef } from "react";

interface ControlWheelProps {
  title: string;
  icon: React.ReactNode;
  value: number;
  onValueChange: (value: number) => void;
  unit?: string;
  color?: string;
  size?: number;
}

function ControlWheel({
  title,
  icon,
  value,
  onValueChange,
  unit = "%",
  color = "#bbfd07",
  size = 140,
}: ControlWheelProps) {
  const animatedValue = useRef(new Animated.Value(value)).current;
  const [currentValue, setCurrentValue] = useState(value);
  const centerX = size / 2;
  const centerY = size / 2;
  const radius = size / 2 - 20;

  const panResponder = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onMoveShouldSetPanResponder: () => true,
    onPanResponderGrant: (evt) => {
      const { locationX, locationY } = evt.nativeEvent;
      updateValueFromPosition(locationX, locationY);
    },
    onPanResponderMove: (evt) => {
      const { locationX, locationY } = evt.nativeEvent;
      updateValueFromPosition(locationX, locationY);
    },
  });

  const updateValueFromPosition = (x: number, y: number) => {
    const dx = x - centerX;
    const dy = y - centerY;
    let angle = Math.atan2(dy, dx);

    // Convert to degrees and normalize to 0-360
    angle = (angle * 180) / Math.PI;
    if (angle < 0) angle += 360;

    // Map angle to value (0-100)
    // Start from top (270 degrees) and go clockwise
    let normalizedAngle = (angle + 90) % 360;
    const newValue = Math.round((normalizedAngle / 360) * 100);

    setCurrentValue(newValue);
    onValueChange(newValue);

    Animated.timing(animatedValue, {
      toValue: newValue,
      duration: 100,
      useNativeDriver: false,
    }).start();
  };

  // Calculate knob position
  const knobAngle = ((currentValue / 100) * 360 - 90) * (Math.PI / 180);
  const knobX = centerX + (radius - 10) * Math.cos(knobAngle);
  const knobY = centerY + (radius - 10) * Math.sin(knobAngle);

  // Create arc path for progress
  const createArcPath = (percentage: number) => {
    const angle = (percentage / 100) * 2 * Math.PI;
    const startAngle = -Math.PI / 2; // Start from top
    const endAngle = startAngle + angle;

    const x1 = centerX + radius * Math.cos(startAngle);
    const y1 = centerY + radius * Math.sin(startAngle);
    const x2 = centerX + radius * Math.cos(endAngle);
    const y2 = centerY + radius * Math.sin(endAngle);

    const largeArcFlag = angle > Math.PI ? 1 : 0;

    return `M ${centerX} ${centerY} L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2} Z`;
  };

  return (
    <View className="items-center mb-8">
      <Text className="text-lg font-bold mb-2" style={{ color: "white" }}>
        {title}
      </Text>
      <View
        className="items-center justify-center mb-2"
        style={{ width: size, height: size }}
      >
        {/* Outer Ring */}
        <View
          className="absolute rounded-full border-4 border-gray-700"
          style={{
            width: size,
            height: size,
          }}
        />

        {/* Progress Ring */}
        <View
          className="absolute rounded-full"
          style={{
            width: size,
            height: size,
            borderWidth: 4,
            borderColor: "transparent",
            borderTopColor: color,
            transform: [{ rotate: `${(currentValue / 100) * 360 - 90}deg` }],
          }}
        />

        {/* Center Circle */}
        <View
          className="absolute rounded-full items-center justify-center border-2"
          style={{
            width: size - 40,
            height: size - 40,
            backgroundColor: "#1C1C1E",
            borderColor: color,
          }}
        >
          <View className="mb-1">{icon}</View>
          <Text className="text-white text-xl font-bold">{currentValue}</Text>
          <Text className="text-gray-400 text-xs">{unit}</Text>
        </View>

        {/* Knob */}
        <View
          className="absolute w-6 h-6 rounded-full border-2 border-white shadow-lg"
          style={{
            backgroundColor: color,
            left: knobX - 12,
            top: knobY - 12,
          }}
        />

        {/* Touch Area */}
        <View
          className="absolute"
          style={{ width: size, height: size }}
          {...panResponder.panHandlers}
        />
      </View>
    </View>
  );
}

export default function DeviceControl() {
  const router = useRouter();
  const { colors, theme } = useTheme();
  const [powerLevel, setPowerLevel] = useState(75);
  const [intensity, setIntensity] = useState(50);
  const [isConnected, setIsConnected] = useState(true);

  return (
    <View className="flex-1" style={{ backgroundColor: colors.background }}>
      <StatusBar style={theme === "dark" ? "light" : "dark"} />

      {/* Header */}
      <Header
        title="Device Control"
        onBackPress={() => router.back()}
        showBackButton={true}
      />

      {/* Connection Status */}
      <View className="mx-4 mb-8">
        <TouchableOpacity
          className="rounded-xl p-4"
          style={{ backgroundColor: colors.cardBackground }}
          onPress={() => setIsConnected(!isConnected)}
        >
          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center">
              <View
                className="w-3 h-3 rounded-full mr-3"
                style={{
                  backgroundColor: isConnected ? colors.primary : "#ef4444",
                }}
              />
              <View>
                <Text
                  className="text-base font-bold"
                  style={{ color: colors.text }}
                >
                  {isConnected ? "Connected" : "Disconnected"}
                </Text>
                <Text
                  className="text-sm"
                  style={{ color: colors.textSecondary }}
                >
                  {isConnected ? "Fitness Device Pro" : "No device found"}
                </Text>
              </View>
            </View>
            <Bluetooth
              size={24}
              color={isConnected ? colors.primary : "#ef4444"}
            />
          </View>
        </TouchableOpacity>
      </View>

      {/* Control Wheels */}
      <View className="flex-1 justify-center px-4">
        <ControlWheel
          title="Power Level"
          icon={<Power size={24} color={colors.primary} />}
          value={powerLevel}
          onValueChange={setPowerLevel}
          unit="%"
          color={colors.primary}
        />

        <ControlWheel
          title="Intensity"
          icon={<Zap size={24} color="#ff6b6b" />}
          value={intensity}
          onValueChange={setIntensity}
          unit="%"
          color="#ff6b6b"
        />
      </View>

      {/* Control Buttons */}
      <View className="px-4 pb-8">
        <View className="flex-row space-x-3">
          <TouchableOpacity
            className="flex-1 py-4 rounded-xl"
            style={{ backgroundColor: colors.primary }}
          >
            <Text
              className="text-center font-bold text-lg"
              style={{ color: colors.background }}
            >
              Start Session
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            className="flex-1 py-4 rounded-xl border"
            style={{
              backgroundColor: colors.cardBackground,
              borderColor: colors.border,
            }}
          >
            <Text
              className="text-center font-bold text-lg"
              style={{ color: colors.text }}
            >
              Stop
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
