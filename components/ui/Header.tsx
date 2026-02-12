import { View, Text, TouchableOpacity } from "react-native";
import { ChevronLeft } from "lucide-react-native";
import React from "react";
import { useTheme } from "@/contexts/ThemeContext";

interface HeaderProps {
  title?: string;
  onBackPress?: () => void;
  rightIcon?: React.ReactNode;
  onRightPress?: () => void;
  showBackButton?: boolean;
}

export default function Header({
  title = "Title",
  onBackPress,
  rightIcon,
  onRightPress,
  showBackButton = true,
}: HeaderProps) {
  const { colors } = useTheme();

  return (
    <View
      className="flex-row items-center justify-between px-4 mt-6 mb-6"
      style={{ backgroundColor: colors.background }}
    >
      {showBackButton ? (
        <TouchableOpacity
          onPress={onBackPress}
          className="p-2 -ml-2"
          activeOpacity={0.7}
        >
          <ChevronLeft size={24} color={colors.text} />
        </TouchableOpacity>
      ) : (
        <View className="w-6" />
      )}
      <Text className="text-lg font-bold" style={{ color: colors.text }}>
        {title}
      </Text>
      {rightIcon ? (
        <TouchableOpacity
          onPress={onRightPress}
          className="p-2 -mr-2"
          activeOpacity={0.7}
        >
          {rightIcon}
        </TouchableOpacity>
      ) : (
        <View className="w-6" />
      )}
    </View>
  );
}
