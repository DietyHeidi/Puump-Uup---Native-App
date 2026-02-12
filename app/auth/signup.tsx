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
import { useRouter } from "expo-router";
import { useTheme } from "@/contexts/ThemeContext";
import { supabase } from "@/lib/supabase";
import React, { useState } from "react";
import * as AppleAuthentication from "expo-apple-authentication";
import * as AuthSession from "expo-auth-session";
import * as WebBrowser from "expo-web-browser";

// Configure WebBrowser for auth session
WebBrowser.maybeCompleteAuthSession();

function SignUpScreen() {
  const router = useRouter();
  const { colors, theme } = useTheme();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [isAppleLoading, setIsAppleLoading] = useState(false);

  const handleGoogleSignUp = async () => {
    setIsGoogleLoading(true);
    try {
      const redirectUrl = AuthSession.makeRedirectUri({
        scheme: "myapp",
        path: "auth/callback",
      });

      console.log("Redirect URL:", redirectUrl);

      // Use the official Supabase OAuth approach
      const authUrl = `${process.env.EXPO_PUBLIC_SUPABASE_URL}/auth/v1/authorize?provider=google&redirect_to=${encodeURIComponent(redirectUrl)}`;

      const result = await WebBrowser.openAuthSessionAsync(
        authUrl,
        redirectUrl,
      );

      console.log("Auth session result:", result);

      if (result.type === "success" && result.url) {
        try {
          // Exchange the authorization code for a session
          const { data: sessionData, error: sessionError } =
            await supabase.auth.exchangeCodeForSession(result.url);

          if (sessionError) {
            console.error("Session exchange error:", sessionError);
            Alert.alert(
              "Error",
              "Failed to complete authentication: " + sessionError.message,
            );
            return;
          }

          if (!sessionData.user) {
            Alert.alert("Error", "Authentication failed - no user data");
            return;
          }

          // Create or update user profile with better error handling
          try {
            const { data: existingProfile, error: fetchError } = await supabase
              .from("profiles")
              .select("id")
              .eq("id", sessionData.user.id)
              .maybeSingle();

            if (fetchError && fetchError.code !== "PGRST116") {
              console.warn("Profile fetch error:", fetchError);
            }

            if (!existingProfile) {
              // Extract user data safely
              const userData = sessionData.user.user_metadata || {};
              const fullName = userData.full_name || userData.name || "";
              const avatarUrl = userData.avatar_url || userData.picture || null;

              const { error: profileError } = await supabase
                .from("profiles")
                .insert({
                  id: sessionData.user.id,
                  email: sessionData.user.email || "",
                  full_name: fullName,
                  avatar_url: avatarUrl,
                  created_at: new Date().toISOString(),
                });

              if (profileError) {
                console.warn("Profile creation failed:", profileError);
                // Don't block login if profile creation fails
              }
            }
          } catch (profileError) {
            console.warn("Profile handling error:", profileError);
            // Don't block login if profile handling fails
          }

          // Navigate to dashboard
          router.replace("/dashboard");
        } catch (urlParseError) {
          console.error("URL parsing error:", urlParseError);
          Alert.alert("Error", "Failed to process authentication response");
        }
      } else if (result.type === "cancel") {
        // User cancelled - this is normal, don't show error
        console.log("User cancelled Google authentication");
        return;
      } else {
        console.error("Unexpected auth session result:", result);
        Alert.alert("Error", "Authentication was cancelled or failed");
      }
    } catch (error: any) {
      console.error("Google Sign-Up error:", error);
      Alert.alert(
        "Error",
        "Google Sign-Up failed. Please check your internet connection and try again.",
      );
    } finally {
      setIsGoogleLoading(false);
    }
  };

  const handleAppleSignUp = async () => {
    if (Platform.OS !== "ios") {
      Alert.alert("Error", "Apple Sign-In is only available on iOS");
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
        Alert.alert("Error", "Failed to sign in with Apple");
      }
    } finally {
      setIsAppleLoading(false);
    }
  };

  const handleSignUp = async () => {
    if (!name || !email || !password) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }

    if (password.length < 6) {
      Alert.alert("Error", "Password must be at least 6 characters");
      return;
    }

    setIsLoading(true);
    try {
      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: {
            full_name: name.trim(),
          },
        },
      });

      if (error) {
        Alert.alert("Error", error.message);
        return;
      }

      if (data.user) {
        Alert.alert(
          "Success",
          "Account created successfully! Please check your email to verify your account.",
          [
            {
              text: "OK",
              onPress: () => router.replace("/dashboard"),
            },
          ],
        );
      }
    } catch (error) {
      Alert.alert("Error", "Failed to create account. Please try again.");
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
              onPress={() => router.back()}
            >
              <ChevronLeft size={20} color={colors.text} />
            </TouchableOpacity>
            <View className="flex-1" />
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
                Create Account
              </Text>
              <Text
                className="text-base"
                style={{ color: colors.textSecondary }}
              >
                Join us and start your fitness journey today
              </Text>
            </View>

            {/* Form */}
            <View>
              {/* Name Input */}
              <View className="mb-6">
                <Text
                  className="text-sm font-medium mb-2"
                  style={{ color: colors.text }}
                >
                  Full Name
                </Text>
                <TextInput
                  className="w-full px-4 py-4 rounded-xl border text-base"
                  style={{
                    backgroundColor: colors.cardBackground,
                    borderColor: colors.border,
                    color: colors.text,
                  }}
                  placeholder="Enter your full name"
                  placeholderTextColor={colors.textMuted}
                  value={name}
                  onChangeText={setName}
                  autoCapitalize="words"
                  autoCorrect={false}
                />
              </View>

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
                    placeholder="Create a password"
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
            </View>

            {/* Sign Up Button */}
            <TouchableOpacity
              className="w-full px-8 py-4 rounded-2xl items-center mb-6"
              style={{
                backgroundColor: colors.primary,
                opacity: isLoading ? 0.7 : 1,
              }}
              onPress={handleSignUp}
              disabled={isLoading || isGoogleLoading || isAppleLoading}
            >
              <Text
                className="font-bold text-lg"
                style={{ color: colors.background }}
              >
                {isLoading ? "Creating Account..." : "Create Account"}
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

            {/* Social Sign Up Buttons */}
            <View className="mb-6">
              {/* Google Sign Up */}
              <TouchableOpacity
                className="w-full px-4 py-4 rounded-xl border flex-row items-center justify-center mb-3"
                style={{
                  backgroundColor: colors.cardBackground,
                  borderColor: colors.border,
                  opacity: isGoogleLoading ? 0.7 : 1,
                }}
                onPress={handleGoogleSignUp}
                disabled={isGoogleLoading || isLoading || isAppleLoading}
              >
                <Text
                  className="text-base font-medium"
                  style={{ color: colors.text }}
                >
                  {isGoogleLoading
                    ? "Signing up with Google..."
                    : "Sign up with Google"}
                </Text>
              </TouchableOpacity>

              {/* Apple Sign Up - Only show on iOS */}
              {Platform.OS === "ios" && (
                <TouchableOpacity
                  className="w-full px-4 py-4 rounded-xl border flex-row items-center justify-center mb-3"
                  style={{
                    backgroundColor: colors.cardBackground,
                    borderColor: colors.border,
                    opacity: isAppleLoading ? 0.7 : 1,
                  }}
                  onPress={handleAppleSignUp}
                  disabled={isAppleLoading || isLoading || isGoogleLoading}
                >
                  <Text
                    className="text-base font-medium"
                    style={{ color: colors.text }}
                  >
                    {isAppleLoading
                      ? "Signing up with Apple..."
                      : "Sign up with Apple"}
                  </Text>
                </TouchableOpacity>
              )}
            </View>

            {/* Login Link */}
            <View className="flex-row justify-center items-center">
              <Text
                className="text-base"
                style={{ color: colors.textSecondary }}
              >
                Already have an account?{" "}
              </Text>
              <TouchableOpacity onPress={() => router.push("/auth/signin")}>
                <Text
                  className="text-base font-semibold"
                  style={{ color: colors.primary }}
                >
                  Login
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

export default SignUpScreen;
