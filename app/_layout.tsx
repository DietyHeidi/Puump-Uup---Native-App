import {
  DefaultTheme,
  ThemeProvider as NavigationThemeProvider,
} from "@react-navigation/native";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { useEffect, useMemo, useCallback } from "react";
import "react-native-reanimated";
import "../global.css";
import { Platform, InteractionManager, Dimensions } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { Host } from "react-native-portalize";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { ThemeProvider, useTheme } from "@/contexts/ThemeContext";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { AuthProvider } from "@/contexts/AuthContext";

import {
  TransitionPresets,
  CardStyleInterpolators,
} from "@react-navigation/stack";

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

function AppNavigator() {
  const { colors, theme } = useTheme();
  const { width: screenWidth } = Dimensions.get("window");

  // Memoize custom theme to prevent unnecessary re-renders
  const customTheme = useMemo(
    () => ({
      ...DefaultTheme,
      colors: {
        ...DefaultTheme.colors,
        background: colors.background,
        card: colors.cardBackground,
        text: colors.text,
        border: colors.border,
        primary: colors.primary,
        // Ensure no white backgrounds leak through
        notification: colors.primary,
      },
    }),
    [colors],
  );

  // Optimized slide interpolator with proper easing
  const slideFromRightInterpolator = useCallback(
    ({ current, next, layouts }) => {
      const translateX = current.progress.interpolate({
        inputRange: [0, 1],
        outputRange: [layouts.screen.width, 0],
        extrapolate: "clamp",
      });

      const opacity = current.progress.interpolate({
        inputRange: [0, 0.3, 1],
        outputRange: [0, 1, 1],
        extrapolate: "clamp",
      });

      return {
        cardStyle: {
          transform: [{ translateX }],
          opacity,
          backgroundColor: colors.background,
        },
        overlayStyle: {
          opacity: current.progress.interpolate({
            inputRange: [0, 1],
            outputRange: [0, 0.3],
            extrapolate: "clamp",
          }),
          backgroundColor: "rgba(0, 0, 0, 0.5)",
        },
      };
    },
    [colors.background],
  );

  // Optimized fade interpolator
  const fadeInterpolator = useCallback(
    ({ current }) => {
      return {
        cardStyle: {
          opacity: current.progress.interpolate({
            inputRange: [0, 1],
            outputRange: [0, 1],
            extrapolate: "clamp",
          }),
          backgroundColor: colors.background,
        },
      };
    },
    [colors.background],
  );

  // Scale fade interpolator for special screens
  const scaleFadeInterpolator = useCallback(
    ({ current }) => {
      const scale = current.progress.interpolate({
        inputRange: [0, 1],
        outputRange: [0.95, 1],
        extrapolate: "clamp",
      });

      const opacity = current.progress.interpolate({
        inputRange: [0, 1],
        outputRange: [0, 1],
        extrapolate: "clamp",
      });

      return {
        cardStyle: {
          transform: [{ scale }],
          opacity,
          backgroundColor: colors.background,
        },
      };
    },
    [colors.background],
  );

  // Optimized transition specs
  const transitionSpecs = useMemo(
    () => ({
      open: {
        animation: "timing",
        config: {
          duration: 500,
          useNativeDriver: true,
        },
      },
      close: {
        animation: "timing",
        config: {
          duration: 400,
          useNativeDriver: true,
        },
      },
    }),
    [],
  );

  // Fast transition specs for quick screens
  const fastTransitionSpecs = useMemo(
    () => ({
      open: {
        animation: "timing",
        config: {
          duration: 350,
          useNativeDriver: true,
        },
      },
      close: {
        animation: "timing",
        config: {
          duration: 300,
          useNativeDriver: true,
        },
      },
    }),
    [],
  );

  return (
    <NavigationThemeProvider value={customTheme}>
      <Stack
        screenOptions={({ route }) => ({
          headerShown: !route.name.startsWith("tempobook"),
          cardStyleInterpolator: slideFromRightInterpolator,
          gestureEnabled: true,
          gestureDirection: "horizontal",
          gestureResponseDistance: {
            horizontal: 50,
            vertical: 135,
          },
          cardStyle: {
            backgroundColor: colors.background,
          },
          transitionSpec: transitionSpecs,
          // Prevent white flash during transitions
          cardOverlayEnabled: true,
          cardShadowEnabled: false,
          // Optimize for performance
          freezeOnBlur: true,
        })}
      >
        <Stack.Screen
          name="index"
          options={{
            headerShown: false,
            cardStyleInterpolator: fadeInterpolator,
            transitionSpec: fastTransitionSpecs,
            gestureEnabled: false,
          }}
        />
        <Stack.Screen
          name="splash"
          options={{
            headerShown: false,
            cardStyleInterpolator: scaleFadeInterpolator,
            transitionSpec: fastTransitionSpecs,
            gestureEnabled: false,
          }}
        />
        <Stack.Screen
          name="welcome"
          options={{
            headerShown: false,
            cardStyleInterpolator: slideFromRightInterpolator,
            transitionSpec: transitionSpecs,
          }}
        />
        <Stack.Screen
          name="onboarding"
          options={{
            headerShown: false,
            cardStyleInterpolator: slideFromRightInterpolator,
            transitionSpec: transitionSpecs,
          }}
        />
        <Stack.Screen
          name="auth"
          options={{
            headerShown: false,
            cardStyleInterpolator: slideFromRightInterpolator,
            transitionSpec: transitionSpecs,
          }}
        />
        <Stack.Screen
          name="dashboard"
          options={{
            headerShown: false,
            cardStyleInterpolator: fadeInterpolator,
            transitionSpec: fastTransitionSpecs,
          }}
        />
        <Stack.Screen
          name="dailyReport"
          options={{
            headerShown: false,
            cardStyleInterpolator: slideFromRightInterpolator,
            transitionSpec: transitionSpecs,
          }}
        />
        <Stack.Screen
          name="settings"
          options={{
            headerShown: false,
            cardStyleInterpolator: slideFromRightInterpolator,
            transitionSpec: transitionSpecs,
          }}
        />
        <Stack.Screen
          name="hardwareControl"
          options={{
            headerShown: false,
            cardStyleInterpolator: scaleFadeInterpolator,
            transitionSpec: transitionSpecs,
          }}
        />
        <Stack.Screen
          name="inbox"
          options={{
            headerShown: false,
            cardStyleInterpolator: slideFromRightInterpolator,
            transitionSpec: transitionSpecs,
          }}
        />
        <Stack.Screen
          name="journey"
          options={{
            headerShown: false,
            cardStyleInterpolator: slideFromRightInterpolator,
            transitionSpec: transitionSpecs,
          }}
        />
        <Stack.Screen
          name="trainingplan"
          options={{
            headerShown: false,
            cardStyleInterpolator: slideFromRightInterpolator,
            transitionSpec: transitionSpecs,
          }}
        />
        <Stack.Screen
          name="postonboarding"
          options={{
            headerShown: false,
            cardStyleInterpolator: slideFromRightInterpolator,
            transitionSpec: transitionSpecs,
          }}
        />
        <Stack.Screen
          name="tracking"
          options={{
            headerShown: false,
            cardStyleInterpolator: slideFromRightInterpolator,
            transitionSpec: transitionSpecs,
          }}
        />
      </Stack>
      <StatusBar style={theme === "dark" ? "light" : "dark"} />
    </NavigationThemeProvider>
  );
}

export default function RootLayout() {
  const [loaded] = useFonts({
    SpaceMono: require("../assets/fonts/SpaceMono-Regular.ttf"),
  });

  useEffect(() => {
    if (process.env.EXPO_PUBLIC_TEMPO && Platform.OS === "web") {
      const { TempoDevtools } = require("tempo-devtools");
      ;
    }

    // Google Sign-In configuration removed - using expo-auth-session instead
  }, []);

  useEffect(() => {
    if (loaded) {
      // Defer splash screen hiding to ensure smooth transition
      InteractionManager.runAfterInteractions(() => {
        SplashScreen.hideAsync();
      });
    }
  }, [loaded]);

  if (!loaded) {
    return null;
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider style={{ backgroundColor: "#0D0D0D" }}>
        <ThemeProvider>
          <LanguageProvider>
            <AuthProvider>
              <Host>
                <AppNavigator />
              </Host>
            </AuthProvider>
          </LanguageProvider>
        </ThemeProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
