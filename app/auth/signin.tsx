import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { ChevronLeft, Eye, EyeOff } from "lucide-react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { useTheme } from "@/contexts/ThemeContext";
import { supabase } from "@/lib/supabase";
import {
  isBiometricAvailable,
  setBiometricLoginEnabled,
  storeBiometricCredentials,
} from "@/utils/biometric";
import React, { useState } from "react";
import * as AppleAuthentication from "expo-apple-authentication";
// Conditionally import Google Sign-in only for native platforms
let GoogleSignin: any = null;
let statusCodes: any = null;

if (Platform.OS !== "web") {
  try {
    const googleSigninModule = require("@react-native-google-signin/google-signin");
    GoogleSignin = googleSigninModule.GoogleSignin;
    statusCodes = googleSigninModule.statusCodes;
  } catch (error) {
    console.warn("Google Sign-in module not available:", error);
  }
}

function SignInScreen() {
  const router = useRouter();
  const { from } = useLocalSearchParams();
  const { colors, theme } = useTheme();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [isAppleLoading, setIsAppleLoading] = useState(false);

  // Configure Google Sign-In
  React.useEffect(() => {
    if (GoogleSignin && Platform.OS !== "web") {
      try {
        GoogleSignin.configure({
          webClientId: process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID!,
          iosClientId: process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID,
        });
      } catch (error) {
        console.warn("Failed to configure Google Sign-in:", error);
      }
    }
  }, []);

  const handleGoogleSignIn = async () => {
    console.log("🚀 Google Sign In button clicked");
    console.log("📱 Platform:", Platform.OS);
    console.log("🔧 Environment:", __DEV__ ? "Development" : "Production");
    setIsGoogleLoading(true);

    try {
      if (Platform.OS === "web") {
        // Web flow - use OAuth
        const { data, error } = await supabase.auth.signInWithOAuth({
          provider: "google",
          options: {
            queryParams: {
              access_type: "offline",
              prompt: "consent",
            },
          },
        });

        if (error) {
          console.error("❌ Web OAuth error:", error);
          Alert.alert(
            "Error",
            "Failed to initiate Google login: " + error.message,
          );
        }
      } else {
        // Mobile flow - use native Google Sign-In with ID token (following Supabase docs)
        console.log("📱 Using native Google Sign-In with ID token");

        if (!GoogleSignin) {
          throw new Error("Google Sign-in not available");
        }

        // Check if Google Play Services are available
        console.log("🔍 Checking Google Play Services...");
        await GoogleSignin.hasPlayServices();
        console.log("✅ Google Play Services available");

        // Sign in and get user info with ID token
        console.log("🔐 Starting Google Sign-In...");
        const userInfo = await GoogleSignin.signIn();
        console.log("📋 User info received:", {
          hasIdToken: !!userInfo.data?.idToken,
          userEmail: userInfo.data?.user?.email,
        });

        if (userInfo.data?.idToken) {
          console.log("✅ Got ID token from Google Sign-In");

          // Use the ID token to authenticate with Supabase
          const { data, error } = await supabase.auth.signInWithIdToken({
            provider: "google",
            token: userInfo.data.idToken,
          });

          if (error) {
            console.error("❌ Supabase ID token authentication error:", error);
            Alert.alert(
              "Authentication Error",
              `Failed to authenticate with Supabase: ${error.message}`,
            );
            return;
          }

          if (data.user) {
            console.log("✅ User authenticated successfully with Supabase");
            await createUserProfile(data.user);
            router.replace("/dashboard");
          } else {
            console.error("❌ No user data received from Supabase");
            Alert.alert("Error", "Authentication failed - no user data");
          }
        } else {
          console.error("❌ No ID token received from Google Sign-In");
          Alert.alert("Error", "No ID token received from Google");
        }
      }
    } catch (error: any) {
      console.error("💥 Google Login error:", error);

      if (statusCodes && error.code === statusCodes.SIGN_IN_CANCELLED) {
        console.log("User cancelled the login flow");
        return;
      } else if (statusCodes && error.code === statusCodes.IN_PROGRESS) {
        Alert.alert("Error", "Sign in operation is already in progress");
      } else if (
        statusCodes &&
        error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE
      ) {
        Alert.alert("Error", "Google Play Services not available or outdated");
      } else {
        Alert.alert("Error", `Google Login failed: ${error.message}`);
      }
    } finally {
      setIsGoogleLoading(false);
    }
  };

  // Helper function to create user profile
  const createUserProfile = async (user: any) => {
    try {
      // Check if user profile exists
      const { data: profile } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .single();

      if (!profile) {
        // Create basic profile
        const { error: profileError } = await supabase.from("profiles").insert({
          id: user.id,
          email: user.email,
          full_name: user.user_metadata?.full_name || "",
          avatar_url: user.user_metadata?.avatar_url || null,
          created_at: new Date().toISOString(),
        });

        if (profileError) {
          console.warn("Profile creation failed:", profileError);
        } else {
          console.log("✅ User profile created successfully");
        }
      }
    } catch (error) {
      console.warn("Profile creation error:", error);
    }
  };

  const handleAppleSignIn = async () => {
    if (Platform.OS !== "ios") {
      Alert.alert("Error", "Apple Login is only available on iOS");
      return;
    }

    setIsAppleLoading(true);
    try {
      const credential = await AppleAuthentication.signInAsync({
        requestedScopes: [
          AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
          AppleAuthentication.AppleAuthenticationScope.EMAIL,
        ],
      });

      if (credential.identityToken) {
        const { data, error } = await supabase.auth.signInWithIdToken({
          provider: "apple",
          token: credential.identityToken,
        });

        if (error) {
          Alert.alert("Error", error.message);
          return;
        }

        if (data.user) {
          // Check if user profile exists in database
          const { data: profile } = await supabase
            .from("profiles")
            .select("*")
            .eq("id", data.user.id)
            .single();

          if (!profile) {
            // Create basic profile with Apple data
            const fullName = credential.fullName
              ? `${credential.fullName.givenName || ""} ${credential.fullName.familyName || ""}`.trim()
              : data.user.user_metadata?.full_name || "";

            const { error: profileError } = await supabase
              .from("profiles")
              .insert({
                id: data.user.id,
                email: credential.email || data.user.email,
                full_name: fullName,
                avatar_url: null,
                created_at: new Date().toISOString(),
              });

            if (profileError) {
              console.warn("Profile creation failed:", profileError);
            }
          }

          router.replace("/dashboard");
        }
      }
    } catch (error: any) {
      if (error.code === "ERR_REQUEST_CANCELED") {
        // User cancelled the sign-in
        return;
      } else {
        Alert.alert("Error", "Failed to login with Apple");
      }
    } finally {
      setIsAppleLoading(false);
    }
  };

  const handleSignIn = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }

    setIsLoading(true);
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error) {
        Alert.alert("Error", error.message);
        return;
      }

      if (data.user) {
        // Check if biometric authentication is available and offer to enable it
        const { available } = await isBiometricAvailable();

        if (available) {
          Alert.alert(
            "Enable Biometric Login?",
            "Would you like to use biometric authentication for faster login next time?",
            [
              {
                text: "Not Now",
                style: "cancel",
                onPress: () => router.replace("/dashboard"),
              },
              {
                text: "Enable",
                onPress: async () => {
                  try {
                    // Store credentials securely for biometric authentication
                    await storeBiometricCredentials(
                      email.trim(),
                      password,
                      data.user.id,
                    );
                    await setBiometricLoginEnabled(true);

                    Alert.alert(
                      "Biometric Login Enabled",
                      "You can now use biometric authentication to sign in quickly.",
                      [
                        {
                          text: "OK",
                          onPress: () => router.replace("/dashboard"),
                        },
                      ],
                    );
                  } catch (error) {
                    console.error("Error enabling biometric login:", error);
                    Alert.alert(
                      "Error",
                      "Failed to enable biometric login. You can enable it later in settings.",
                      [
                        {
                          text: "OK",
                          onPress: () => router.replace("/dashboard"),
                        },
                      ],
                    );
                  }
                },
              },
            ],
          );
        } else {
          router.replace("/dashboard");
        }
      }
    } catch (error) {
      Alert.alert("Error", "Failed to login. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView
      className="flex-1"
      style={{ backgroundColor: colors.background }}
    >
      <StatusBar style={theme === "dark" ? "light" : "dark"} />
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
          {/* Header */}
          <View className="flex-row items-center justify-between px-4 mt-6 mb-8">
            <TouchableOpacity
              className="w-10 h-10 rounded-full items-center justify-center"
              style={{ backgroundColor: colors.cardBackground }}
              onPress={() => {
                if (from === "biometric") {
                  router.back();
                } else {
                  router.push("/welcome");
                }
              }}
            >
              <ChevronLeft size={20} color={colors.text} />
            </TouchableOpacity>
            <View className="w-10" />
          </View>

          {/* Content */}
          <View className="px-6">
            {/* Welcome Text */}
            <View className="mb-8">
              <Text
                className="text-3xl font-bold mb-2"
                style={{ color: colors.text }}
              >
                Welcome Back
              </Text>
              <Text
                className="text-base"
                style={{ color: colors.textSecondary }}
              >
                Login to continue your fitness journey
              </Text>
            </View>

            {/* Form */}
            <View>
              {/* Email Input */}
              <View className="mb-6">
                <Text
                  className="text-sm font-medium mb-2"
                  style={{ color: colors.text }}
                >
                  Email
                </Text>
                <TextInput
                  className="w-full px-4 py-4 rounded-xl border text-base"
                  style={{
                    backgroundColor: colors.cardBackground,
                    borderColor: colors.border,
                    color: colors.text,
                  }}
                  placeholder="Enter your email"
                  placeholderTextColor={colors.textMuted}
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              </View>

              {/* Password Input */}
              <View className="mb-6">
                <Text
                  className="text-sm font-medium mb-2"
                  style={{ color: colors.text }}
                >
                  Password
                </Text>
                <View className="relative">
                  <TextInput
                    className="w-full px-4 py-4 rounded-xl border text-base pr-12"
                    style={{
                      backgroundColor: colors.cardBackground,
                      borderColor: colors.border,
                      color: colors.text,
                    }}
                    placeholder="Enter your password"
                    placeholderTextColor={colors.textMuted}
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry={!showPassword}
                    autoCapitalize="none"
                    autoCorrect={false}
                  />
                  <TouchableOpacity
                    className="absolute right-4 top-4"
                    onPress={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeOff size={20} color={colors.textSecondary} />
                    ) : (
                      <Eye size={20} color={colors.textSecondary} />
                    )}
                  </TouchableOpacity>
                </View>
              </View>

              {/* Forgot Password Link */}
              <View className="flex-row justify-end mb-6">
                <TouchableOpacity
                  onPress={() =>
                    Alert.alert(
                      "Forgot Password",
                      "Password reset functionality will be implemented soon.",
                    )
                  }
                >
                  <Text
                    className="text-sm font-medium"
                    style={{ color: colors.primary }}
                  >
                    Forgot Password?
                  </Text>
                </TouchableOpacity>
              </View>

              {/* Login Button */}
              <TouchableOpacity
                className="w-full px-8 py-4 rounded-2xl items-center mb-8"
                style={{
                  backgroundColor: colors.primary,
                  opacity: isLoading ? 0.7 : 1,
                }}
                onPress={handleSignIn}
                disabled={isLoading || isGoogleLoading || isAppleLoading}
              >
                <Text
                  className="font-bold text-lg"
                  style={{ color: colors.background }}
                >
                  {isLoading ? "Logging In..." : "Login"}
                </Text>
              </TouchableOpacity>

              {/* Divider */}
              <View className="flex-row items-center mb-6">
                <View
                  className="flex-1 h-px"
                  style={{ backgroundColor: colors.border }}
                />
                <Text
                  className="mx-4 text-sm"
                  style={{ color: colors.textSecondary }}
                >
                  OR
                </Text>
                <View
                  className="flex-1 h-px"
                  style={{ backgroundColor: colors.border }}
                />
              </View>

              {/* Social Login Buttons */}
              <View className="mb-6">
                {/* Google Login */}
                <TouchableOpacity
                  className="w-full px-4 py-4 rounded-xl border flex-row items-center justify-center mb-3"
                  style={{
                    backgroundColor: colors.cardBackground,
                    borderColor: colors.border,
                    opacity: isGoogleLoading ? 0.7 : 1,
                  }}
                  onPress={() => {
                    console.log("🔘 Google login button pressed");
                    if (Platform.OS === "web" || GoogleSignin) {
                      handleGoogleSignIn();
                    } else {
                      Alert.alert(
                        "Error",
                        "Google Sign-in is not available in this environment",
                      );
                    }
                  }}
                  disabled={
                    isGoogleLoading ||
                    isLoading ||
                    isAppleLoading ||
                    (Platform.OS !== "web" && !GoogleSignin)
                  }
                  activeOpacity={0.7}
                >
                  <Text
                    className="text-base font-medium"
                    style={{
                      color:
                        Platform.OS !== "web" && !GoogleSignin
                          ? colors.textMuted
                          : colors.text,
                    }}
                  >
                    {isGoogleLoading
                      ? "Logging in with Google..."
                      : Platform.OS !== "web" && !GoogleSignin
                        ? "Google Sign-in unavailable"
                        : "Login with Google"}
                  </Text>
                </TouchableOpacity>

                {/* Apple Login - Only show on iOS */}
                {Platform.OS === "ios" && (
                  <TouchableOpacity
                    className="w-full px-4 py-4 rounded-xl border flex-row items-center justify-center mb-3"
                    style={{
                      backgroundColor: colors.cardBackground,
                      borderColor: colors.border,
                      opacity: isAppleLoading ? 0.7 : 1,
                    }}
                    onPress={handleAppleSignIn}
                    disabled={isAppleLoading || isLoading || isGoogleLoading}
                  >
                    <Text
                      className="text-base font-medium"
                      style={{ color: colors.text }}
                    >
                      {isAppleLoading
                        ? "Logging in with Apple..."
                        : "Login with Apple"}
                    </Text>
                  </TouchableOpacity>
                )}
              </View>

              {/* Sign Up Link */}
              <View className="mb-8">
                <View className="flex-row justify-center items-center">
                  <Text
                    className="text-base"
                    style={{ color: colors.textSecondary }}
                  >
                    Don't have an account?{" "}
                  </Text>
                  <TouchableOpacity onPress={() => router.push("/auth/signup")}>
                    <Text
                      className="text-base font-semibold"
                      style={{ color: colors.primary }}
                    >
                      Sign Up
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

export default SignInScreen;
