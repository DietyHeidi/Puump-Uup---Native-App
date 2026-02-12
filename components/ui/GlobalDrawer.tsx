import React, { useRef, useEffect } from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { Modalize } from "react-native-modalize";
import { useTheme } from "@/contexts/ThemeContext";

interface GlobalDrawerProps {
  visible: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  maxHeight?: number;
  minHeight?: number;
}

export default function GlobalDrawer({
  visible,
  onClose,
  title,
  subtitle,
  children,
  maxHeight,
  minHeight = 400,
}: GlobalDrawerProps) {
  const { colors } = useTheme();
  const modalizeRef = useRef<Modalize>(null);

  useEffect(() => {
    if (visible) {
      modalizeRef.current?.open();
    } else {
      modalizeRef.current?.close();
    }
  }, [visible]);

  return (
    <Modalize
      ref={modalizeRef}
      onClosed={onClose}
      adjustToContentHeight={!maxHeight}
      modalHeight={maxHeight}
      handlePosition="inside"
      handleStyle={{
        backgroundColor: colors.textSecondary,
        width: 48,
        height: 4,
      }}
      modalStyle={{
        backgroundColor: colors.cardBackground,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.25,
        shadowRadius: 20,
        elevation: 20,
        minHeight,
      }}
      overlayStyle={{
        backgroundColor: "rgba(0, 0, 0, 0.5)",
      }}
      panGestureEnabled={true}
      closeOnOverlayTap={true}
      disableScrollIfPossible={false}
    >
      {/* Header */}
      <View
        className="px-6 py-4"
        style={{
          borderBottomWidth: 1,
          borderBottomColor: colors.border,
        }}
      >
        <Text className="text-xl font-bold" style={{ color: colors.text }}>
          {title}
        </Text>
        {subtitle && (
          <Text
            className="text-sm mt-1"
            style={{ color: colors.textSecondary }}
          >
            {subtitle}
          </Text>
        )}
      </View>

      {/* Content */}
      <ScrollView
        style={{ flex: 1 }}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: 24,
          paddingVertical: 16,
        }}
      >
        {children}
      </ScrollView>

      {/* Close Button */}
      <View className="px-6 pb-6 pt-4">
        <TouchableOpacity
          className="py-4 rounded-2xl items-center"
          style={{ backgroundColor: colors.background }}
          onPress={onClose}
        >
          <Text
            className="font-semibold text-base"
            style={{ color: colors.text }}
          >
            Close
          </Text>
        </TouchableOpacity>
      </View>
    </Modalize>
  );
}
