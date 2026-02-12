import { View, TouchableOpacity, Image } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  Home,
  MapPin,
  Heart,
  User,
  Plus,
  Gamepad2,
  Power,
  Settings,
  Activity,
  Play,
  Rocket,
  LucideIcon,
} from "lucide-react-native";
import { useRouter } from "expo-router";
import { useTheme } from "@/contexts/ThemeContext";
import * as Haptics from "expo-haptics";
import React from "react";

interface NavItem {
  id: string;
  icon: LucideIcon;
  onPress?: () => void;
}

interface BottomNavigationProps {
  activeTab?: string;
  onTabPress?: (tabId: string) => void;
  items?: NavItem[];
  centerButtonAction?: () => void;
  centerButtonIcon?: LucideIcon;
}

export default function BottomNavigation({
  activeTab = "home",
  onTabPress,
  items,
  centerButtonAction,
  centerButtonIcon = Rocket,
}: BottomNavigationProps) {
  const router = useRouter();

  const navigationItems = items || [
    { id: "home", icon: Home },
    { id: "heart", icon: Heart },
    { id: "journey", icon: MapPin },
    { id: "user", icon: User },
  ];
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();

  // Split items for center button layout
  const leftItems = navigationItems.slice(0, 2);
  const rightItems = navigationItems.slice(2);
  const CenterIcon = centerButtonIcon;

  return (
    <View
      className="absolute bottom-0 left-0 right-0"
      style={{
        backgroundColor: colors.cardBackground,
        paddingBottom: insets.bottom,
        borderTopWidth: 1,
        borderTopColor: colors.border,
      }}
    >
      <View className="flex-row items-center py-3 px-4 relative">
        {/* Left Navigation Items */}
        <View className="flex-1 flex-row justify-around">
          {leftItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = activeTab === item.id;

            return (
              <TouchableOpacity
                key={item.id}
                className="items-center"
                onPress={async () => {
                  try {
                    await Haptics.impactAsync(
                      Haptics.ImpactFeedbackStyle.Heavy,
                    );
                  } catch (error) {
                    console.log("Haptic feedback error:", error);
                  }
                  if (item.onPress) {
                    item.onPress();
                  } else {
                    onTabPress?.(item.id);
                  }
                }}
              >
                <IconComponent
                  size={24}
                  color={isActive ? colors.primary : colors.textSecondary}
                />
                {isActive && (
                  <View
                    className="w-1 h-1 rounded-full mt-1"
                    style={{ backgroundColor: colors.primary }}
                  />
                )}
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Center Prominent Button */}
        <TouchableOpacity
          className="w-14 h-14 rounded-full items-center justify-center mx-4 -mt-2"
          style={{
            backgroundColor: colors.primary,
            borderWidth: 1,
            borderColor: colors.border,
          }}
          onPress={async () => {
            try {
              await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
            } catch (error) {
              console.log("Haptic feedback error:", error);
            }
            if (centerButtonAction) {
              centerButtonAction();
            } else {
              router.push("/hardwareControl");
            }
          }}
          activeOpacity={0.8}
        >
          <Rocket size={28} color={colors.background} />
        </TouchableOpacity>

        {/* Right Navigation Items */}
        <View className="flex-1 flex-row justify-around">
          {rightItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = activeTab === item.id;

            return (
              <TouchableOpacity
                key={item.id}
                className="items-center"
                onPress={async () => {
                  try {
                    await Haptics.impactAsync(
                      Haptics.ImpactFeedbackStyle.Heavy,
                    );
                  } catch (error) {
                    console.log("Haptic feedback error:", error);
                  }
                  if (item.onPress) {
                    item.onPress();
                  } else {
                    onTabPress?.(item.id);
                  }
                }}
              >
                <IconComponent
                  size={24}
                  color={isActive ? colors.primary : colors.textSecondary}
                />
                {isActive && (
                  <View
                    className="w-1 h-1 rounded-full mt-1"
                    style={{ backgroundColor: colors.primary }}
                  />
                )}
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    </View>
  );
}
