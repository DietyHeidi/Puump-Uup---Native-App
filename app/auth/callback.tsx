import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, Platform } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { supabase } from "@/lib/supabase";
import { useTheme } from "@/contexts/ThemeContext";

export default function AuthCallback() {
  const router = useRouter();
  const { colors } = useTheme();
  const params = useLocalSearchParams();
  const [status, setStatus] = useState<"loading" | "error" | "success">(
    "loading",
  );
  const [errorMessage, setErrorMessage] = useState<string>("");

  useEffect(() => {
    const handleAuthCallback = async () => {
      try {
        console.log("🔄 Processing auth callback");

        // Check if user is already authenticated first
        const {
          data: { session },
        } = await supabase.auth.getSession();
        if (session?.user) {
          console.log("✅ User already authenticated");
          setStatus("success");
          router.replace("/dashboard");
          return;
        }

        let code: string | null = null;
        let errorParam: string | null = null;
        let errorDescription: string | null = null;

        if (Platform.OS === "web") {
          // Web platform - get from URL search params
          const urlParams = new URLSearchParams(window.location.search);
          code = urlParams.get("code");
          errorParam = urlParams.get("error");
          errorDescription = urlParams.get("error_description");
        } else {
          // Mobile platform - get from route params
          code = (params.code as string) || null;
          errorParam = (params.error as string) || null;
          errorDescription = (params.error_description as string) || null;
        }

        console.log("🔄 Callback params:", {
          hasCode: !!code,
          hasError: !!errorParam,
        });

        // Check for OAuth errors first
        if (errorParam) {
          console.error("❌ OAuth error:", errorParam, errorDescription);
          setStatus("error");
          setErrorMessage(errorDescription || errorParam);
          return;
        }

        // Handle PKCE code exchange
        if (code) {
          console.log("🔄 Exchanging code for session (PKCE flow)");

          const { data, error } =
            await supabase.auth.exchangeCodeForSession(code);

          if (error) {
            console.error("❌ Code exchange error:", error);
            setStatus("error");
            setErrorMessage(error.message);
            return;
          }

          if (data.session?.user) {
            console.log("✅ Session established successfully");
            await createUserProfile(data.session.user);
            setStatus("success");

            // Clean up URL on web
            if (Platform.OS === "web") {
              window.history.replaceState(
                {},
                document.title,
                window.location.pathname,
              );
            }

            router.replace("/dashboard");
            return;
          }
        }

        // If we get here, something went wrong
        console.error("❌ No authentication data found");
        setStatus("error");
        setErrorMessage(
          "Authentication failed. No valid session data received.",
        );
      } catch (error: any) {
        console.error("💥 Auth callback error:", error);
        setStatus("error");
        setErrorMessage("Authentication failed. Please try again.");
      }
    };

    handleAuthCallback();
  }, [router, params]);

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
          console.warn("⚠️ Profile creation failed:", profileError);
        } else {
          console.log("✅ User profile created successfully");
        }
      }
    } catch (error) {
      console.warn("⚠️ Profile creation error:", error);
    }
  };

  const handleRetry = () => {
    router.replace("/auth/signin");
  };

  if (status === "error") {
    return (
      <View
        className="flex-1 items-center justify-center px-6"
        style={{ backgroundColor: colors.background }}
      >
        <Text
          className="text-lg font-semibold mb-2 text-center"
          style={{ color: colors.text }}
        >
          Authentication Error
        </Text>
        <Text
          className="text-base mb-6 text-center"
          style={{ color: colors.textSecondary }}
        >
          {errorMessage}
        </Text>
        <TouchableOpacity
          className="px-6 py-3 rounded-xl"
          style={{ backgroundColor: colors.primary }}
          onPress={handleRetry}
        >
          <Text
            className="text-base font-semibold"
            style={{ color: colors.background }}
          >
            Try Again
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (status === "success") {
    return (
      <View
        className="flex-1 items-center justify-center"
        style={{ backgroundColor: colors.background }}
      >
        <Text style={{ color: colors.text }}>Authentication successful!</Text>
      </View>
    );
  }

  return (
    <View
      className="flex-1 items-center justify-center"
      style={{ backgroundColor: colors.background }}
    >
      <Text style={{ color: colors.text }}>
        {status === "loading"
          ? "Completing authentication..."
          : "Processing..."}
      </Text>
    </View>
  );
}
