import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Switch,
  Image,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import {
  ChevronLeft,
  User,
  Bell,
  Shield,
  Moon,
  Globe,
  HelpCircle,
  Info,
  LogOut,
  ChevronRight,
  Palette,
  Type,
  BookOpen,
  FileText,
  Check,
} from "lucide-react-native";
import { useRouter } from "expo-router";
import { Colors } from "@/constants";
import { useTheme } from "@/contexts/ThemeContext";
import { useAuth } from "@/contexts/AuthContext";
import { GlobalDrawer } from "@/components/ui";
import React, { useState } from "react";

export default function Settings() {
  const router = useRouter();
  const { signOut } = useAuth();
  const {
    colors,
    theme,
    toggleTheme,
    customColors,
    updateCustomColor,
    resetCustomColors,
    resetColorGroup,
    fontFamily,
  } = useTheme();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [darkModeEnabled, setDarkModeEnabled] = useState(theme === "dark");
  const [languageDrawerVisible, setLanguageDrawerVisible] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState("English");

  // Profile data for display only
  const profileData = {
    name: "Rupak Chakraborty",
    email: "rupak@example.com",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=facearea&facepad=2",
  };

  // Language options
  const languages = [
    { code: "en", name: "English", flag: "🇺🇸" },
    { code: "es", name: "Spanish", flag: "🇪🇸" },
    { code: "fr", name: "French", flag: "🇫🇷" },
    { code: "de", name: "German", flag: "🇩🇪" },
    { code: "it", name: "Italian", flag: "🇮🇹" },
    { code: "pt", name: "Portuguese", flag: "🇵🇹" },
    { code: "ru", name: "Russian", flag: "🇷🇺" },
    { code: "ja", name: "Japanese", flag: "🇯🇵" },
    { code: "ko", name: "Korean", flag: "🇰🇷" },
    { code: "zh", name: "Chinese", flag: "🇨🇳" },
  ];

  const handleLanguageSelect = (language: string) => {
    setSelectedLanguage(language);
    setLanguageDrawerVisible(false);
  };

  const SettingItem = ({
    icon: Icon,
    title,
    subtitle,
    onPress,
    showArrow = true,
    rightComponent,
  }: {
    icon: any;
    title: string;
    subtitle?: string;
    onPress?: () => void;
    showArrow?: boolean;
    rightComponent?: React.ReactNode;
  }) => (
    <TouchableOpacity
      className="flex-row items-center px-4 py-4 mb-2 rounded-xl"
      style={{ backgroundColor: colors.cardBackground }}
      onPress={onPress}
    >
      <View
        className="w-10 h-10 rounded-full items-center justify-center mr-3"
        style={{ backgroundColor: colors.primary }}
      >
        <Icon size={20} color={Colors.background} />
      </View>
      <View className="flex-1">
        <Text className="text-body font-medium" style={{ color: colors.text }}>
          {title}
        </Text>
        {subtitle && (
          <Text
            className="text-subhead mt-1"
            style={{ color: colors.textSecondary }}
          >
            {subtitle}
          </Text>
        )}
      </View>
      {rightComponent ||
        (showArrow && <ChevronRight size={20} color={colors.textSecondary} />)}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView
      className="flex-1"
      style={{ backgroundColor: colors.background }}
    >
      <StatusBar style={theme === "dark" ? "light" : "dark"} />

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="flex-row items-center justify-between px-4 mt-6 mb-6">
          <TouchableOpacity
            onPress={() => {
              if (router.canGoBack()) {
                router.back();
              } else {
                router.push("/dashboard");
              }
            }}
          >
            <ChevronLeft size={24} color={colors.text} />
          </TouchableOpacity>
          <Text
            className="text-headline font-semibold"
            style={{ color: colors.text }}
          >
            Settings
          </Text>
          <View className="w-6" />
        </View>

        {/* Profile Section */}
        <View className="px-4 mb-6">
          <TouchableOpacity
            className="rounded-xl p-4"
            style={{ backgroundColor: colors.cardBackground }}
            onPress={() => router.push("/settings/profile")}
            activeOpacity={0.7}
          >
            <View className="flex-row items-center">
              <Image
                source={{ uri: profileData.avatar }}
                className="w-16 h-16 rounded-full mr-4"
              />
              <View className="flex-1">
                <Text
                  className="text-headline font-semibold"
                  style={{ color: colors.text }}
                >
                  {profileData.name}
                </Text>
                <Text
                  className="text-subhead"
                  style={{ color: colors.textSecondary }}
                >
                  {profileData.email}
                </Text>
              </View>
              <View className="flex-row items-center">
                <ChevronRight size={20} color={colors.textSecondary} />
              </View>
            </View>
          </TouchableOpacity>
        </View>

        {/* Account Settings */}
        <View className="px-4 mb-6">
          <Text
            className="text-title2 font-bold mb-4"
            style={{ color: colors.text }}
          >
            Account
          </Text>
          <SettingItem
            icon={User}
            title="Profile"
            subtitle="Manage your personal information"
            onPress={() => router.push("/settings/profile")}
          />
          <SettingItem
            icon={Bell}
            title="Notifications"
            subtitle="Push notifications and alerts"
            showArrow={false}
            rightComponent={
              <Switch
                value={notificationsEnabled}
                onValueChange={setNotificationsEnabled}
                trackColor={{ false: "#767577", true: colors.primary }}
                thumbColor={notificationsEnabled ? "#ffffff" : "#f4f3f4"}
              />
            }
          />
          <SettingItem
            icon={Shield}
            title="Privacy & Security"
            subtitle="Data protection and security settings"
            onPress={() => router.push("/settings/privacy")}
          />
        </View>

        {/* App Settings */}
        <View className="px-4 mb-6">
          <Text
            className="text-title2 font-bold mb-4"
            style={{ color: colors.text }}
          >
            App Settings
          </Text>
          <SettingItem
            icon={Moon}
            title="Dark Mode"
            subtitle="Toggle dark/light theme"
            showArrow={false}
            rightComponent={
              <Switch
                value={darkModeEnabled}
                onValueChange={(value) => {
                  setDarkModeEnabled(value);
                  toggleTheme();
                }}
                trackColor={{ false: "#767577", true: colors.primary }}
                thumbColor={darkModeEnabled ? "#ffffff" : "#f4f3f4"}
              />
            }
          />
          <SettingItem
            icon={Globe}
            title="Language"
            subtitle={selectedLanguage}
            onPress={() => {
              console.log("Language setting tapped - opening drawer");
              setLanguageDrawerVisible(true);
            }}
          />
          <SettingItem
            icon={Palette}
            title="Customizations"
            subtitle="Personalize colors, fonts, and appearance"
            onPress={() => {
              console.log(
                "Customizations pressed - navigating to customizations",
              );
              router.push("/settings/customizations");
            }}
          />
        </View>

        {/* Legal */}
        <View className="px-4 mb-6">
          <Text
            className="text-title2 font-bold mb-4"
            style={{ color: colors.text }}
          >
            Legal
          </Text>
          <SettingItem
            icon={Shield}
            title="Privacy Policy"
            subtitle="How we protect your data"
            onPress={() => console.log("Privacy Policy pressed")}
          />
          <SettingItem
            icon={FileText}
            title="Terms of Service"
            subtitle="Terms and conditions of use"
            onPress={() => console.log("Terms of Service pressed")}
          />
        </View>

        {/* Support */}
        <View className="px-4 mb-6">
          <Text
            className="text-title2 font-bold mb-4"
            style={{ color: colors.text }}
          >
            Support
          </Text>
          <SettingItem
            icon={HelpCircle}
            title="Help & Support"
            subtitle="Get help and contact support"
            onPress={() => console.log("Help pressed")}
          />
          <SettingItem
            icon={BookOpen}
            title="Manual"
            subtitle="User manual and documentation"
            onPress={() => console.log("Manual pressed")}
          />
          <SettingItem
            icon={Info}
            title="About"
            subtitle="App version and information"
            onPress={() => {
              console.log("About pressed - navigating to about");
              router.push("/settings/about");
            }}
          />
        </View>

        {/* Logout */}
        <View className="px-4 mb-8">
          <TouchableOpacity
            className="flex-row items-center px-4 py-4 bg-red-500/10 rounded-xl border border-red-500/20"
            onPress={async () => {
              try {
                await signOut();
                router.replace("/welcome");
              } catch (error) {
                console.error("Logout error:", error);
              }
            }}
          >
            <View className="w-10 h-10 bg-red-500/20 rounded-full items-center justify-center mr-3">
              <LogOut size={20} color="#ef4444" />
            </View>
            <Text className="text-red-500 text-base font-medium flex-1">
              Logout
            </Text>
          </TouchableOpacity>
        </View>

        {/* Bottom spacing */}
        <View className="h-8" />
      </ScrollView>

      {/* Language Selection Drawer */}
      <GlobalDrawer
        visible={languageDrawerVisible}
        onClose={() => setLanguageDrawerVisible(false)}
        title="Select Language"
        subtitle="Choose your preferred language"
      >
        {languages.map((language, index) => (
          <TouchableOpacity
            key={language.code}
            className="flex-row items-center py-4"
            style={{
              borderBottomColor:
                index === languages.length - 1 ? "transparent" : colors.border,
              borderBottomWidth: index === languages.length - 1 ? 0 : 1,
            }}
            onPress={() => handleLanguageSelect(language.name)}
            activeOpacity={0.7}
          >
            <View
              className="w-12 h-12 rounded-full items-center justify-center mr-4"
              style={{ backgroundColor: colors.background }}
            >
              <Text className="text-2xl">{language.flag}</Text>
            </View>
            <View className="flex-1">
              <Text
                className="text-base font-semibold"
                style={{ color: colors.text }}
              >
                {language.name}
              </Text>
            </View>
            {selectedLanguage === language.name && (
              <View
                className="w-6 h-6 rounded-full items-center justify-center"
                style={{ backgroundColor: colors.primary }}
              >
                <Check size={16} color={colors.background} />
              </View>
            )}
          </TouchableOpacity>
        ))}
      </GlobalDrawer>
    </SafeAreaView>
  );
}
