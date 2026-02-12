import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Linking,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import {
  ChevronLeft,
  Info,
  Mail,
  Globe,
  Shield,
  FileText,
  Heart,
  ExternalLink,
  ChevronRight,
} from "lucide-react-native";
import { useRouter } from "expo-router";
import { useTheme } from "@/contexts/ThemeContext";
import { APP_CONFIG } from "@/constants/AppConstants";
import React from "react";

interface InfoItemProps {
  icon: React.ComponentType<any>;
  title: string;
  subtitle?: string;
  onPress?: () => void;
  showArrow?: boolean;
}

function InfoItem({
  icon: Icon,
  title,
  subtitle,
  onPress,
  showArrow = false,
}: InfoItemProps) {
  const { colors } = useTheme();

  return (
    <TouchableOpacity
      className="flex-row items-center px-4 py-4 mb-2 rounded-xl"
      style={{ backgroundColor: colors.cardBackground }}
      onPress={onPress}
      disabled={!onPress}
    >
      <View
        className="w-10 h-10 rounded-full items-center justify-center mr-3"
        style={{ backgroundColor: colors.primary }}
      >
        <Icon size={20} color={colors.background} />
      </View>
      <View className="flex-1">
        <Text className="text-base font-medium" style={{ color: colors.text }}>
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
      {showArrow && <ExternalLink size={16} color={colors.textSecondary} />}
    </TouchableOpacity>
  );
}

export default function AboutScreen() {
  const router = useRouter();
  const { colors, theme } = useTheme();

  const handleEmailPress = () => {
    Linking.openURL(`mailto:${APP_CONFIG.SUPPORT_EMAIL}`);
  };

  const handleWebsitePress = () => {
    Linking.openURL("https://puumpuup.com");
  };

  const handleTermsPress = () => {
    // TODO: Replace with actual Terms of Service URL
    Alert.alert(
      "Terms of Service",
      "Terms of Service will be available soon. Please contact support for more information.",
    );
  };

  const handlePrivacyPress = () => {
    // TODO: Replace with actual Privacy Policy URL
    Alert.alert(
      "Privacy Policy",
      "Privacy Policy will be available soon. Please contact support for more information.",
    );
  };

  const handleLicensesPress = () => {
    router.push("/settings/licenses");
  };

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
            About
          </Text>
        </View>

        {/* App Info Section */}
        <View className="px-4 mb-6">
          <View
            className="rounded-xl p-6 items-center"
            style={{ backgroundColor: colors.cardBackground }}
          >
            {/* App Icon/Logo */}
            <View
              className="w-20 h-20 rounded-2xl items-center justify-center mb-4"
              style={{ backgroundColor: colors.primary }}
            >
              <Heart size={40} color={colors.background} />
            </View>

            {/* App Name and Version */}
            <Text
              className="text-2xl font-bold mb-2"
              style={{ color: colors.text }}
            >
              {APP_CONFIG.NAME}
            </Text>
            <Text
              className="text-base mb-4"
              style={{ color: colors.textSecondary }}
            >
              Version {APP_CONFIG.VERSION}
            </Text>

            {/* App Description */}
            <Text
              className="text-sm text-center leading-5"
              style={{ color: colors.textSecondary }}
            >
              Your personal fitness companion for tracking workouts, staying
              motivated, and building healthy habits. Designed with simplicity
              and effectiveness in mind.
            </Text>
          </View>
        </View>

        {/* Company Information */}
        <View className="px-4 mb-6">
          <Text
            className="text-lg font-bold mb-4"
            style={{ color: colors.text }}
          >
            Company
          </Text>
          <InfoItem
            icon={Globe}
            title="Visit Website"
            subtitle="puumpuup.com"
            onPress={handleWebsitePress}
            showArrow={true}
          />
          <InfoItem
            icon={Mail}
            title="Contact Support"
            subtitle={APP_CONFIG.SUPPORT_EMAIL}
            onPress={handleEmailPress}
            showArrow={true}
          />
        </View>

        {/* Open Source Information */}
        <View className="px-4 mb-6">
          <Text
            className="text-lg font-bold mb-4"
            style={{ color: colors.text }}
          >
            Open Source
          </Text>
          <TouchableOpacity
            className="flex-row items-center px-4 py-4 mb-2 rounded-xl"
            style={{ backgroundColor: colors.cardBackground }}
            onPress={handleLicensesPress}
          >
            <View
              className="w-10 h-10 rounded-full items-center justify-center mr-3"
              style={{ backgroundColor: colors.primary }}
            >
              <Info size={20} color={colors.background} />
            </View>
            <View className="flex-1">
              <Text
                className="text-base font-medium"
                style={{ color: colors.text }}
              >
                Open Source Licenses
              </Text>
              <Text
                className="text-sm mt-1"
                style={{ color: colors.textSecondary }}
              >
                Third-party software licenses
              </Text>
            </View>
            <ChevronRight size={16} color={colors.textSecondary} />
          </TouchableOpacity>
        </View>

        {/* Copyright */}
        <View className="px-4 mb-8">
          <View
            className="rounded-xl p-4"
            style={{ backgroundColor: colors.cardBackground }}
          >
            <Text
              className="text-sm text-center"
              style={{ color: colors.textMuted }}
            >
              © {new Date().getFullYear()} puump uup®. All rights reserved.
            </Text>
            <Text
              className="text-xs text-center mt-2"
              style={{ color: colors.textMuted }}
            >
              Made with ❤️ for fitness enthusiasts
            </Text>
          </View>
        </View>

        {/* Build Information (for debugging/support) */}
        <View className="px-4 mb-8">
          <Text
            className="text-lg font-bold mb-4"
            style={{ color: colors.text }}
          >
            Technical Information
          </Text>
          <View
            className="rounded-xl p-4"
            style={{ backgroundColor: colors.cardBackground }}
          >
            <View className="flex-row justify-between mb-2">
              <Text className="text-sm" style={{ color: colors.textSecondary }}>
                Platform:
              </Text>
              <Text className="text-sm" style={{ color: colors.text }}>
                React Native
              </Text>
            </View>
            <View className="flex-row justify-between mb-2">
              <Text className="text-sm" style={{ color: colors.textSecondary }}>
                Framework:
              </Text>
              <Text className="text-sm" style={{ color: colors.text }}>
                Expo
              </Text>
            </View>
            <View className="flex-row justify-between">
              <Text className="text-sm" style={{ color: colors.textSecondary }}>
                Build:
              </Text>
              <Text className="text-sm" style={{ color: colors.text }}>
                {new Date().getFullYear()}.
                {String(new Date().getMonth() + 1).padStart(2, "0")}
              </Text>
            </View>
          </View>
        </View>

        {/* Bottom spacing */}
        <View className="h-8" />
      </ScrollView>
    </SafeAreaView>
  );
}
