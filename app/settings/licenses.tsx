import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Linking,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import {
  ChevronLeft,
  ExternalLink,
  Code,
  Package,
  Smartphone,
  Palette,
  Navigation,
  Zap,
} from "lucide-react-native";
import { useRouter } from "expo-router";
import { useTheme } from "@/contexts/ThemeContext";
import React from "react";

interface License {
  name: string;
  version: string;
  license: string;
  description: string;
  url?: string;
  icon: React.ComponentType<any>;
  category: string;
}

const licenses: License[] = [
  {
    name: "React Native",
    version: "0.79.2",
    license: "MIT License",
    description: "Core framework for building native mobile apps using React",
    url: "https://github.com/facebook/react-native",
    icon: Smartphone,
    category: "Core Framework",
  },
  {
    name: "Expo SDK",
    version: "53.0.0",
    license: "MIT License",
    description: "Platform for universal React applications with native APIs",
    url: "https://github.com/expo/expo",
    icon: Package,
    category: "Development Platform",
  },
  {
    name: "React Navigation",
    version: "7.0.14",
    license: "MIT License",
    description: "Routing and navigation for React Native apps",
    url: "https://github.com/react-navigation/react-navigation",
    icon: Navigation,
    category: "Navigation",
  },
  {
    name: "Lucide React Native",
    version: "0.479.0",
    license: "ISC License",
    description: "Beautiful & consistent icon toolkit for React Native",
    url: "https://github.com/lucide-icons/lucide",
    icon: Zap,
    category: "UI Components",
  },
  {
    name: "NativeWind",
    version: "4.1.23",
    license: "MIT License",
    description: "Tailwind CSS for React Native",
    url: "https://github.com/marklawlor/nativewind",
    icon: Palette,
    category: "Styling",
  },
  {
    name: "Tailwind CSS",
    version: "3.4.17",
    license: "MIT License",
    description: "Utility-first CSS framework",
    url: "https://github.com/tailwindlabs/tailwindcss",
    icon: Palette,
    category: "Styling",
  },
  {
    name: "TypeScript",
    version: "5.8.3",
    license: "Apache License 2.0",
    description:
      "Typed superset of JavaScript that compiles to plain JavaScript",
    url: "https://github.com/microsoft/TypeScript",
    icon: Code,
    category: "Language",
  },
  {
    name: "React Native Reanimated",
    version: "3.17.4",
    license: "MIT License",
    description:
      "React Native's Animated library reimplemented for better performance",
    url: "https://github.com/software-mansion/react-native-reanimated",
    icon: Zap,
    category: "Animation",
  },
  {
    name: "React Native Gesture Handler",
    version: "2.24.0",
    license: "MIT License",
    description:
      "Declarative API exposing platform native touch and gesture system",
    url: "https://github.com/software-mansion/react-native-gesture-handler",
    icon: Smartphone,
    category: "Gestures",
  },
  {
    name: "React Native Safe Area Context",
    version: "5.4.0",
    license: "MIT License",
    description: "Flexible way to handle safe area insets in React Native",
    url: "https://github.com/th3rdwave/react-native-safe-area-context",
    icon: Smartphone,
    category: "UI Components",
  },
];

interface LicenseItemProps {
  license: License;
}

function LicenseItem({ license }: LicenseItemProps) {
  const { colors } = useTheme();
  const IconComponent = license.icon;

  const handlePress = () => {
    if (license.url) {
      Linking.openURL(license.url);
    }
  };

  return (
    <TouchableOpacity
      className="rounded-xl p-4 mb-3"
      style={{ backgroundColor: colors.cardBackground }}
      onPress={handlePress}
      disabled={!license.url}
    >
      <View className="flex-row items-start">
        <View
          className="w-10 h-10 rounded-full items-center justify-center mr-3 mt-1"
          style={{ backgroundColor: colors.primary }}
        >
          <IconComponent size={20} color={colors.background} />
        </View>
        <View className="flex-1">
          <View className="flex-row items-center justify-between mb-1">
            <Text
              className="text-base font-bold"
              style={{ color: colors.text }}
            >
              {license.name}
            </Text>
            {license.url && (
              <ExternalLink size={16} color={colors.textSecondary} />
            )}
          </View>
          <Text
            className="text-sm mb-2"
            style={{ color: colors.textSecondary }}
          >
            {license.description}
          </Text>
          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center">
              <View
                className="px-2 py-1 rounded mr-2"
                style={{ backgroundColor: colors.background }}
              >
                <Text
                  className="text-xs font-medium"
                  style={{ color: colors.textMuted }}
                >
                  v{license.version}
                </Text>
              </View>
              <View
                className="px-2 py-1 rounded mr-2"
                style={{ backgroundColor: colors.background }}
              >
                <Text
                  className="text-xs font-medium"
                  style={{ color: colors.textMuted }}
                >
                  {license.category}
                </Text>
              </View>
            </View>
            <Text
              className="text-xs font-medium"
              style={{ color: colors.primary }}
            >
              {license.license}
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

export default function LicensesScreen() {
  const router = useRouter();
  const { colors, theme } = useTheme();

  // Group licenses by category
  const groupedLicenses = licenses.reduce(
    (acc, license) => {
      if (!acc[license.category]) {
        acc[license.category] = [];
      }
      acc[license.category].push(license);
      return acc;
    },
    {} as Record<string, License[]>,
  );

  return (
    <SafeAreaView
      className="flex-1"
      style={{ backgroundColor: colors.background }}
    >
      <StatusBar style={theme === "dark" ? "light" : "dark"} />

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="flex-row items-center px-4 mt-6 mb-6">
          <TouchableOpacity onPress={() => router.back()}>
            <ChevronLeft size={24} color={colors.text} />
          </TouchableOpacity>
          <Text
            className="text-lg font-bold ml-4"
            style={{ color: colors.text }}
          >
            Open Source Licenses
          </Text>
        </View>

        {/* Introduction */}
        <View className="px-4 mb-6">
          <View
            className="rounded-xl p-4"
            style={{ backgroundColor: colors.cardBackground }}
          >
            <Text
              className="text-base font-semibold mb-2"
              style={{ color: colors.text }}
            >
              Third-Party Software
            </Text>
            <Text
              className="text-sm leading-5"
              style={{ color: colors.textSecondary }}
            >
              This app is built using various open source libraries and
              frameworks. We are grateful to the open source community for their
              contributions. Tap on any item to view its source code.
            </Text>
          </View>
        </View>

        {/* Grouped Licenses */}
        <View className="px-4">
          {Object.entries(groupedLicenses).map(
            ([category, categoryLicenses]) => (
              <View key={category} className="mb-6">
                <Text
                  className="text-lg font-bold mb-4"
                  style={{ color: colors.text }}
                >
                  {category}
                </Text>
                {categoryLicenses.map((license, index) => (
                  <LicenseItem key={`${category}-${index}`} license={license} />
                ))}
              </View>
            ),
          )}
        </View>

        {/* License Information */}
        <View className="px-4 mb-8">
          <View
            className="rounded-xl p-4"
            style={{ backgroundColor: colors.cardBackground }}
          >
            <Text
              className="text-base font-semibold mb-2"
              style={{ color: colors.text }}
            >
              License Information
            </Text>
            <Text
              className="text-sm leading-5 mb-3"
              style={{ color: colors.textSecondary }}
            >
              All third-party libraries are used in accordance with their
              respective licenses. Full license texts are available in the
              source repositories linked above.
            </Text>
            <Text className="text-xs" style={{ color: colors.textMuted }}>
              Last updated: {new Date().toLocaleDateString()}
            </Text>
          </View>
        </View>

        {/* Bottom spacing */}
        <View className="h-8" />
      </ScrollView>
    </SafeAreaView>
  );
}
