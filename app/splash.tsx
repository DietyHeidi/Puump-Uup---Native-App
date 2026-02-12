import { View, Text, ActivityIndicator } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { useTheme } from "@/contexts/ThemeContext";
import { useAuth } from "@/contexts/AuthContext";
import {
  isBiometricLoginEnabled,
  hasBiometricCredentials,
} from "@/utils/biometric";
import React, { useEffect } from "react";

export default function SplashScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { session, loading } = useAuth();

  useEffect(() => {
    const initializeApp = async () => {
      try {
        // Wait for auth context to load
        if (loading) return;

        // Simulate loading time for app initialization
        await new Promise((resolve) => setTimeout(resolve, 2000));

        if (session?.user) {
          // User is authenticated, check if biometric is enabled
          const biometricEnabled = await isBiometricLoginEnabled();

          if (biometricEnabled) {
            // User has biometric login enabled, require biometric auth
            router.replace("/biometric-auth");
          } else {
            // User is authenticated but no biometric, go directly to dashboard
            router.replace("/dashboard");
          }
        } else {
          // User is not authenticated, check if they have biometric credentials stored
          const biometricEnabled = await isBiometricLoginEnabled();
          const hasCredentials = await hasBiometricCredentials();

          if (biometricEnabled && hasCredentials) {
            // User has biometric enabled and stored credentials, show biometric auth
            router.replace("/biometric-auth");
          } else {
            // No session and no biometric credentials, go to welcome screen
            router.replace("/welcome");
          }
        }
      } catch (error) {
        console.error("App initialization error:", error);
        // Fallback to welcome screen on error
        router.replace("/welcome");
      }
    };

    initializeApp();
  }, [router, session, loading]);

  return (
    <SafeAreaView
      className="flex-1 items-center justify-center"
      style={{ backgroundColor: colors.background }}
    >
      {/* App Title */}
      <View className="items-center mb-8">
        <Text
          className="text-3xl font-bold mb-2"
          style={{ color: colors.primary }}
        >
          puump uup
        </Text>
        <Text className="text-lg" style={{ color: colors.textSecondary }}>
          Fitness App
        </Text>
      </View>

      {/* Loading Indicator */}
      <ActivityIndicator size="large" color={colors.primary} />
    </SafeAreaView>
  );
}
