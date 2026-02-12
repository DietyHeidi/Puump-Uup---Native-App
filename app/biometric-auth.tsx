import { View, Text, TouchableOpacity, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { BlurView } from "expo-blur";
import { Fingerprint, Lock } from "lucide-react-native";
import { useRouter } from "expo-router";
import { Stack } from "expo-router";
import { useTheme } from "@/contexts/ThemeContext";
import { useAuth } from "@/contexts/AuthContext";
import {
  authenticateWithBiometrics,
  isBiometricAvailable,
  getBiometricCredentials,
  hasBiometricCredentials,
} from "@/utils/biometric";
import { supabase } from "@/lib/supabase";
import React, { useState, useEffect } from "react";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withDelay,
} from "react-native-reanimated";

export default function BiometricAuthScreen() {
  const router = useRouter();
  const { colors, theme } = useTheme();
  const { session } = useAuth();
  const [biometricType, setBiometricType] = useState("Biometric");
  const [isAuthenticating, setIsAuthenticating] = useState(false);

  // Animation values for each ring
  const outerRingScale = useSharedValue(1);
  const middleRingScale = useSharedValue(1);
  const innerRingScale = useSharedValue(1);
  const outerRingOpacity = useSharedValue(0.015);
  const middleRingOpacity = useSharedValue(0.025);
  const innerRingOpacity = useSharedValue(0.04);

  useEffect(() => {
    checkBiometricType();
    // Removed auto-trigger to let user choose between biometric and passcode

    // Start the pulse animation with staggered delays
    const startPulseAnimation = () => {
      // Outer ring starts first
      outerRingScale.value = withRepeat(
        withTiming(1.1, { duration: 2000 }),
        -1,
        true,
      );
      outerRingOpacity.value = withRepeat(
        withTiming(0.03, { duration: 2000 }),
        -1,
        true,
      );

      // Middle ring starts with 400ms delay
      middleRingScale.value = withDelay(
        400,
        withRepeat(withTiming(1.08, { duration: 2000 }), -1, true),
      );
      middleRingOpacity.value = withDelay(
        400,
        withRepeat(withTiming(0.05, { duration: 2000 }), -1, true),
      );

      // Inner ring starts with 800ms delay
      innerRingScale.value = withDelay(
        800,
        withRepeat(withTiming(1.06, { duration: 2000 }), -1, true),
      );
      innerRingOpacity.value = withDelay(
        800,
        withRepeat(withTiming(0.08, { duration: 2000 }), -1, true),
      );
    };

    startPulseAnimation();
  }, []);

  const checkBiometricType = async () => {
    try {
      const { available, biometricType: type } = await isBiometricAvailable();
      if (available) {
        setBiometricType(type);
      }
    } catch (error) {
      console.error("Error checking biometric type:", error);
    }
  };

  const handleBiometricAuth = async () => {
    if (isAuthenticating) return;

    console.log("[BIOMETRIC AUTH] Starting biometric authentication process");
    setIsAuthenticating(true);

    try {
      console.log(
        "[BIOMETRIC AUTH] Attempting biometric authentication with type:",
        biometricType,
      );
      const result = await authenticateWithBiometrics(
        `Unlock Puump with your ${biometricType.toLowerCase()}`,
      );

      console.log("[BIOMETRIC AUTH] Biometric authentication result:", {
        success: result.success,
        error: result.error,
      });

      if (result.success) {
        console.log(
          "[BIOMETRIC AUTH] Biometric authentication successful, checking for stored credentials",
        );

        // Check if we have stored credentials for automatic login
        const hasCredentials = await hasBiometricCredentials();
        console.log("[BIOMETRIC AUTH] Has stored credentials:", hasCredentials);

        if (hasCredentials) {
          console.log(
            "[BIOMETRIC AUTH] Retrieving stored credentials for Supabase login",
          );
          // Get stored credentials and authenticate with Supabase
          const credentials = await getBiometricCredentials();
          console.log(
            "[BIOMETRIC AUTH] Retrieved credentials:",
            credentials
              ? { email: credentials.email, userId: credentials.userId }
              : null,
          );

          if (credentials) {
            try {
              console.log(
                "[BIOMETRIC AUTH] Attempting Supabase authentication with stored credentials",
              );
              const { data, error } = await supabase.auth.signInWithPassword({
                email: credentials.email,
                password: credentials.password,
              });

              console.log("[BIOMETRIC AUTH] Supabase auth result:", {
                hasUser: !!data?.user,
                hasSession: !!data?.session,
                error: error?.message,
              });

              if (error) {
                console.error(
                  "[BIOMETRIC AUTH] Supabase authentication error:",
                  error,
                );
                // Credentials might be invalid, prompt user to sign in again
                Alert.alert(
                  "Authentication Failed",
                  "Your stored credentials are no longer valid. Please sign in again.",
                  [
                    {
                      text: "Sign In",
                      onPress: () => router.push("/auth/signin?from=biometric"),
                    },
                  ],
                );
                return;
              }

              if (data.user) {
                console.log(
                  "[BIOMETRIC AUTH] Successfully authenticated with Supabase, navigating to dashboard",
                );
                // Successfully authenticated with Supabase
                router.replace("/dashboard");
                return;
              }
            } catch (supabaseError) {
              console.error(
                "[BIOMETRIC AUTH] Supabase authentication error:",
                supabaseError,
              );
              Alert.alert(
                "Authentication Error",
                "Failed to authenticate with stored credentials. Please sign in again.",
                [
                  {
                    text: "Sign In",
                    onPress: () => router.push("/auth/signin?from=biometric"),
                  },
                ],
              );
              return;
            }
          } else {
            console.log(
              "[BIOMETRIC AUTH] No credentials retrieved despite hasCredentials being true",
            );
          }
        }

        // If we have an active session but no stored credentials (legacy case)
        console.log(
          "[BIOMETRIC AUTH] Checking for existing session:",
          !!session,
        );
        if (session) {
          console.log(
            "[BIOMETRIC AUTH] Found existing session, navigating to dashboard",
          );
          router.replace("/dashboard");
        } else {
          console.log(
            "[BIOMETRIC AUTH] No stored credentials and no active session",
          );
          // No stored credentials and no active session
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
        }
      } else {
        console.log(
          "[BIOMETRIC AUTH] Biometric authentication failed:",
          result.error,
        );
        // Authentication failed
        Alert.alert(
          "Authentication Failed",
          result.error ||
            "Couldn't unlock Puump with biometrics. Try again or use your password.",
          [
            {
              text: "Try Again",
              onPress: () => handleBiometricAuth(),
            },
            {
              text: "Login with Password",
              onPress: () => router.push("/auth/signin?from=biometric"),
            },
          ],
        );
      }
    } catch (error) {
      console.error("[BIOMETRIC AUTH] Biometric authentication error:", error);
      Alert.alert(
        "Authentication Error",
        "Something went wrong with biometric unlock. Let's get you signed in another way.",
        [
          {
            text: "Sign In",
            onPress: () => router.push("/auth/signin?from=biometric"),
          },
        ],
      );
    } finally {
      console.log(
        "[BIOMETRIC AUTH] Biometric authentication process completed",
      );
      setIsAuthenticating(false);
    }
  };

  const handleSkipBiometric = () => {
    router.push("/auth/signin?from=biometric");
  };

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <SafeAreaView
        className="flex-1 items-center justify-center px-8"
        style={{ backgroundColor: colors.background }}
      >
        <StatusBar style={theme === "dark" ? "light" : "dark"} />

        {/* Biometric Icon */}
        <View className="relative items-center justify-center mb-12">
          {/* Very Subtle Blurred Circle Background with Animation */}
          <Animated.View
            className="absolute w-60 h-60 rounded-full"
            style={[
              {
                backgroundColor: colors.primary,
              },
              useAnimatedStyle(() => ({
                transform: [{ scale: outerRingScale.value }],
                opacity: outerRingOpacity.value,
              })),
            ]}
          />
          <Animated.View
            className="absolute w-48 h-48 rounded-full"
            style={[
              {
                backgroundColor: colors.primary,
              },
              useAnimatedStyle(() => ({
                transform: [{ scale: middleRingScale.value }],
                opacity: middleRingOpacity.value,
              })),
            ]}
          />
          <Animated.View
            className="absolute w-36 h-36 rounded-full"
            style={[
              {
                backgroundColor: colors.primary,
              },
              useAnimatedStyle(() => ({
                transform: [{ scale: innerRingScale.value }],
                opacity: innerRingOpacity.value,
              })),
            ]}
          />

          {/* Icon Container */}
          <View className="w-28 h-28 rounded-2xl items-center justify-center z-10">
            <Fingerprint size={48} color={colors.primary} />
          </View>
        </View>

        {/* Title and Description */}
        <View className="items-center mb-20">
          <Text
            className="text-3xl font-bold mb-6 text-center"
            style={{ color: colors.text }}
          >
            Ready to Puump?
          </Text>
          <Text
            className="text-lg text-center leading-6 px-4"
            style={{ color: colors.textSecondary }}
          >
            Unlock your fitness journey with {biometricType.toLowerCase()}. Your
            workouts, progress, and goals are waiting.
          </Text>
        </View>

        {/* Action Buttons */}
        <View className="w-full items-center">
          <TouchableOpacity
            className="w-full px-8 py-4 rounded-2xl items-center mb-8"
            style={{
              backgroundColor: colors.primary,
              opacity: isAuthenticating ? 0.7 : 1,
            }}
            onPress={handleBiometricAuth}
            disabled={isAuthenticating}
          >
            <View className="flex-row items-center">
              <Fingerprint size={20} color={colors.background} />
              <Text
                className="font-bold text-lg ml-2"
                style={{ color: colors.background }}
              >
                {isAuthenticating
                  ? "Authenticating..."
                  : `Use ${biometricType}`}
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            className="items-center py-2"
            onPress={handleSkipBiometric}
          >
            <Text
              className="text-base underline"
              style={{ color: colors.textSecondary }}
            >
              Login with Password
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </>
  );
}
