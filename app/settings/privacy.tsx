import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import {
  ChevronLeft,
  Fingerprint,
  Lock,
  Eye,
  Key,
  Shield,
  ChevronRight,
  Check,
} from "lucide-react-native";
import { useRouter } from "expo-router";
import { useTheme } from "@/contexts/ThemeContext";
import {
  isBiometricAvailable,
  authenticateWithBiometrics,
  isBiometricLoginEnabled,
  setBiometricLoginEnabled,
  hasBiometricCredentials,
  clearBiometricCredentials,
} from "@/utils/biometric";
import { supabase } from "@/lib/supabase";
import GlobalDrawer from "@/components/ui/GlobalDrawer";

export default function PrivacySecurityScreen() {
  const router = useRouter();
  const { colors, theme } = useTheme();

  // Security settings state
  const [biometricEnabled, setBiometricEnabled] = useState(false);
  const [biometricAvailable, setBiometricAvailable] = useState(true);
  const [biometricType, setBiometricType] = useState(
    "Biometric Authentication",
  );
  const [availableBiometricTypes, setAvailableBiometricTypes] = useState<
    string[]
  >([]);
  const [autoLockEnabled, setAutoLockEnabled] = useState(true);
  const [autoLockTime, setAutoLockTime] = useState("5 minutes");
  const [secureScreenshots, setSecureScreenshots] = useState(false);
  const [showAutoLockDrawer, setShowAutoLockDrawer] = useState(false);

  useEffect(() => {
    initializeBiometricSettings();
  }, []);

  const initializeBiometricSettings = async () => {
    try {
      const {
        available,
        biometricType: type,
        availableTypes,
      } = await isBiometricAvailable();
      setBiometricAvailable(available);
      setBiometricType(type);
      setAvailableBiometricTypes(availableTypes || []);

      if (available) {
        const enabled = await isBiometricLoginEnabled();
        setBiometricEnabled(enabled);
      }
    } catch (error) {
      console.error("Error initializing biometric settings:", error);
      setBiometricAvailable(false);
      setBiometricEnabled(false);
    }
  };

  const handleBiometricToggle = async (value: boolean) => {
    if (!biometricAvailable) {
      Alert.alert(
        "Biometric Unavailable",
        "Biometric authentication is not available on this device.",
      );
      return;
    }

    if (value) {
      // Test biometric authentication before enabling
      const result = await authenticateWithBiometrics(
        `Enable ${biometricType} authentication for secure access`,
      );

      if (result.success) {
        // Check if we have stored credentials for automatic login
        const hasCredentials = await hasBiometricCredentials();

        if (hasCredentials) {
          // Already have credentials, just enable biometric login
          await setBiometricLoginEnabled(true);
          setBiometricEnabled(true);
          Alert.alert(
            "Biometric Login Enabled",
            "You can now use biometric authentication to sign in quickly.",
          );
        } else {
          // Check if user has an active session
          const {
            data: { user },
          } = await supabase.auth.getUser();

          if (user) {
            // User is signed in but no stored credentials
            Alert.alert(
              "Setup Required",
              "Please sign in once to enable biometric authentication.",
              [
                {
                  text: "Sign In",
                  onPress: () => router.push("/auth/signin?from=biometric"),
                },
              ],
            );
          } else {
            Alert.alert(
              "Setup Required",
              "Please sign in to enable biometric authentication.",
              [
                {
                  text: "Sign In",
                  onPress: () => router.push("/auth/signin"),
                },
              ],
            );
          }
        }
      } else {
        Alert.alert(
          "Authentication Failed",
          result.error || "Unable to enable biometric authentication.",
        );
      }
    } else {
      await setBiometricLoginEnabled(false);
      setBiometricEnabled(false);
      // Clear stored credentials when disabling
      await clearBiometricCredentials();
      Alert.alert(
        "Disabled",
        `${biometricType} authentication has been disabled.`,
      );
    }
  };

  const handleChangePassword = () => {
    Alert.alert(
      "Change Password",
      "You will be redirected to change your password.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Continue",
          onPress: () => console.log("Navigate to change password"),
        },
      ],
    );
  };

  const SecurityItem = ({
    icon: Icon,
    title,
    subtitle,
    onPress,
    rightComponent,
  }: {
    icon: any;
    title: string;
    subtitle?: string;
    onPress?: () => void;
    rightComponent?: React.ReactNode;
  }) => {
    return (
      <TouchableOpacity
        className="flex-row items-center px-4 py-4 mb-3 rounded-xl"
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
          <Text
            className="text-base font-medium"
            style={{ color: colors.text }}
          >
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
        {rightComponent}
      </TouchableOpacity>
    );
  };

  const handleAutoLockTimeSelect = (time: string) => {
    setAutoLockTime(time);
    setShowAutoLockDrawer(false);
  };

  const timeOptions = [
    {
      label: "Immediately",
      value: "Immediately",
      description: "Lock as soon as you leave the app",
    },
    {
      label: "30 seconds",
      value: "30 seconds",
      description: "Lock after 30 seconds of inactivity",
    },
    {
      label: "1 minute",
      value: "1 minute",
      description: "Lock after 1 minute of inactivity",
    },
    {
      label: "5 minutes",
      value: "5 minutes",
      description: "Lock after 5 minutes of inactivity",
    },
    {
      label: "15 minutes",
      value: "15 minutes",
      description: "Lock after 15 minutes of inactivity",
    },
    {
      label: "30 minutes",
      value: "30 minutes",
      description: "Lock after 30 minutes of inactivity",
    },
    {
      label: "1 hour",
      value: "1 hour",
      description: "Lock after 1 hour of inactivity",
    },
    {
      label: "Never",
      value: "Never",
      description: "Never automatically lock the app",
    },
  ];

  return (
    <SafeAreaView
      className="flex-1"
      style={{ backgroundColor: colors.background }}
    >
      <StatusBar style={theme === "dark" ? "light" : "dark"} />

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="flex-row items-center px-4 mt-6 mb-8">
          <TouchableOpacity onPress={() => router.back()}>
            <ChevronLeft size={24} color={colors.text} />
          </TouchableOpacity>
          <Text
            className="text-xl font-bold ml-4"
            style={{ color: colors.text }}
          >
            Privacy & Security
          </Text>
        </View>

        {/* Authentication Group */}
        <View className="px-4 mb-6">
          <Text
            className="text-lg font-bold mb-4"
            style={{ color: colors.text }}
          >
            Authentication
          </Text>

          {/* Biometric Authentication */}
          <SecurityItem
            icon={Fingerprint}
            title="Biometric Login"
            subtitle={
              biometricAvailable
                ? biometricEnabled
                  ? availableBiometricTypes.length > 1
                    ? `${availableBiometricTypes.join(" & ")} enabled for secure access`
                    : `${biometricType} enabled for secure access`
                  : availableBiometricTypes.length > 1
                    ? `Use ${availableBiometricTypes.join(" or ")} to unlock the app`
                    : `Use ${biometricType} to unlock the app`
                : "Biometric authentication is not available on this device"
            }
            rightComponent={
              <Switch
                value={biometricEnabled}
                onValueChange={handleBiometricToggle}
                disabled={!biometricAvailable}
                trackColor={{ false: "#E5E7EB", true: colors.primary }}
                thumbColor={"#ffffff"}
              />
            }
          />

          {/* Password Management */}
          <SecurityItem
            icon={Key}
            title="Change Password"
            subtitle="Update your account password"
            onPress={handleChangePassword}
          />
        </View>

        {/* App Security Group */}
        <View className="px-4 mb-6">
          <Text
            className="text-lg font-bold mb-4"
            style={{ color: colors.text }}
          >
            App Security
          </Text>
          {/* Auto-lock */}
          <SecurityItem
            icon={Lock}
            title="Auto-Lock"
            subtitle={
              autoLockEnabled ? `App locks after ${autoLockTime}` : "Disabled"
            }
            rightComponent={
              <Switch
                value={autoLockEnabled}
                onValueChange={setAutoLockEnabled}
                trackColor={{ false: "#E5E7EB", true: colors.primary }}
                thumbColor={"#ffffff"}
              />
            }
          />

          {/* Auto-lock time selector */}
          {autoLockEnabled && (
            <TouchableOpacity
              className="flex-row items-center px-4 py-4 mb-3 rounded-xl"
              style={{ backgroundColor: colors.cardBackground }}
              onPress={() => setShowAutoLockDrawer(true)}
              activeOpacity={0.7}
            >
              <View
                className="w-10 h-10 rounded-full items-center justify-center mr-3"
                style={{ backgroundColor: colors.primary }}
              >
                <Lock size={20} color={colors.background} />
              </View>
              <View className="flex-1">
                <Text
                  className="text-base font-medium"
                  style={{ color: colors.text }}
                >
                  Auto-Lock Time
                </Text>
                <Text
                  className="text-sm mt-1"
                  style={{ color: colors.textSecondary }}
                >
                  Currently set to {autoLockTime}
                </Text>
              </View>
              <ChevronRight size={20} color={colors.textSecondary} />
            </TouchableOpacity>
          )}

          {/* Block Screenshots */}
          <SecurityItem
            icon={Eye}
            title="Block Screenshots"
            subtitle={
              secureScreenshots
                ? "Screenshots are blocked"
                : "Allow screenshots"
            }
            rightComponent={
              <Switch
                value={secureScreenshots}
                onValueChange={setSecureScreenshots}
                trackColor={{ false: "#E5E7EB", true: colors.primary }}
                thumbColor={"#ffffff"}
              />
            }
          />
        </View>

        {/* Bottom spacing */}
        <View className="h-8" />
      </ScrollView>

      {/* Auto-Lock Time Drawer */}
      <GlobalDrawer
        visible={showAutoLockDrawer}
        onClose={() => setShowAutoLockDrawer(false)}
        title="Auto-Lock Time"
        subtitle="Choose when the app should automatically lock"
      >
        {timeOptions.map((option, index) => (
          <TouchableOpacity
            key={option.value}
            className="flex-row items-center py-4"
            style={{
              borderBottomColor:
                index === timeOptions.length - 1
                  ? "transparent"
                  : colors.border,
              borderBottomWidth: index === timeOptions.length - 1 ? 0 : 1,
            }}
            onPress={() => handleAutoLockTimeSelect(option.value)}
            activeOpacity={0.7}
          >
            <View className="flex-1">
              <Text
                className="text-base font-semibold"
                style={{ color: colors.text }}
              >
                {option.label}
              </Text>
              <Text
                className="text-sm mt-1"
                style={{ color: colors.textSecondary }}
              >
                {option.description}
              </Text>
            </View>
            {autoLockTime === option.value && (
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
