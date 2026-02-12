import { View, Text, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import React, { useEffect } from "react";
import { useTheme } from "@/contexts/ThemeContext";
import { useTranslation } from "@/contexts/LanguageContext";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  Easing,
} from "react-native-reanimated";

// Animated Word Component
function AnimatedWord({
  word,
  startDelay = 0,
}: {
  word: string;
  startDelay?: number;
}) {
  const translateY = useSharedValue(100);
  const opacity = useSharedValue(0);

  useEffect(() => {
    // Reveal animation
    translateY.value = withDelay(
      startDelay,
      withTiming(0, {
        duration: 800,
        easing: Easing.out(Easing.back(1.2)),
      }),
    );
    opacity.value = withDelay(
      startDelay,
      withTiming(1, {
        duration: 800,
        easing: Easing.out(Easing.ease),
      }),
    );

    // Hide animation after 2 seconds
    setTimeout(() => {
      translateY.value = withTiming(-50, {
        duration: 600,
        easing: Easing.bezier(0.55, 0.06, 0.68, 0.19),
      });
      opacity.value = withTiming(0, {
        duration: 600,
        easing: Easing.bezier(0.55, 0.06, 0.68, 0.19),
      });
    }, startDelay + 2000);
  }, [startDelay]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateY: translateY.value }],
      opacity: opacity.value,
    };
  });

  return (
    <Animated.View style={[animatedStyle, { position: "absolute" }]}>
      <Text
        className="text-6xl font-semibold"
        style={{
          color: "white",
          textAlign: "center",
          letterSpacing: 3,
        }}
      >
        {word}
      </Text>
    </Animated.View>
  );
}

export default function WelcomeScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { t } = useTranslation();

  const words = ["dicker.", "grösser.", "härter.", "potenter."];
  const wordDuration = 2600; // 800ms reveal + 2000ms display + 600ms hide + 200ms gap

  return (
    <SafeAreaView
      className="flex-1 justify-between px-8 py-12"
      style={{ backgroundColor: colors.background }}
    >
      {/* Top Content */}
      <View className="flex-1 justify-center items-center">
        <View className="items-center mb-16">
          <Text
            className="text-3xl font-bold mb-8 text-center"
            style={{ color: colors.primary }}
          >
            puump uup
          </Text>

          {/* Animated text */}
          <View
            className="justify-center items-center mb-12"
            style={{ minHeight: 80, width: "100%" }}
          >
            <View
              style={{
                position: "relative",
                height: 80,
                width: "100%",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              {words.map((word, index) => (
                <AnimatedWord
                  key={`word-${index}`}
                  word={word}
                  startDelay={index * wordDuration}
                />
              ))}
            </View>
          </View>

          <Text
            className="text-lg text-center px-4"
            style={{ color: colors.textSecondary }}
          >
            Transform your fitness journey with personalized workouts and smart
            tracking
          </Text>
        </View>

        {/* Primary CTA - moved outside and made full width */}
        <View className="w-full px-4">
          <TouchableOpacity
            className="w-full py-5 rounded-2xl items-center"
            style={{ backgroundColor: colors.primary }}
            onPress={() => router.push("/onboarding")}
          >
            <Text
              className="font-bold text-lg"
              style={{ color: colors.background }}
            >
              Get Started
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Bottom Login Link */}
      <View className="pb-4">
        <View className="flex-row justify-center items-center">
          <Text className="text-base" style={{ color: colors.textSecondary }}>
            Already have an account?{" "}
          </Text>
          <TouchableOpacity onPress={() => router.push("/auth/signin")}>
            <Text
              className="font-semibold text-base"
              style={{ color: colors.primary }}
            >
              Login
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}
