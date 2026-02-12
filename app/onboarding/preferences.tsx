import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  Dumbbell,
  Home,
  MapPin,
  Settings,
} from "lucide-react-native";
import { useRouter } from "expo-router";
import { useTheme } from "@/contexts/ThemeContext";
import React, { useState } from "react";

interface Preference {
  id: string;
  title: string;
  options: string[];
}

const preferences: Preference[] = [
  {
    id: "workout_duration",
    title: "Preferred Workout Duration",
    options: ["15-30 min", "30-45 min", "45-60 min", "60+ min"],
  },
  {
    id: "workout_frequency",
    title: "How often do you want to workout?",
    options: ["2-3 times/week", "4-5 times/week", "6-7 times/week", "Daily"],
  },
  {
    id: "workout_location",
    title: "Where do you prefer to workout?",
    options: ["At home", "At gym", "Outdoors", "Anywhere"],
  },
  {
    id: "experience_level",
    title: "What's your fitness experience level?",
    options: ["Beginner", "Intermediate", "Advanced", "Expert"],
  },
];

export default function PreferencesScreen() {
  const router = useRouter();
  const { colors, theme } = useTheme();
  const [selectedPreferences, setSelectedPreferences] = useState<
    Record<string, string>
  >({});

  const selectPreference = (preferenceId: string, option: string) => {
    setSelectedPreferences((prev) => ({
      ...prev,
      [preferenceId]: option,
    }));
  };

  const handleFinish = () => {
    // TODO: Save preferences to storage or context
    router.replace("/dashboard");
  };

  const isFormComplete = true;

  const getIcon = (preferenceId: string) => {
    switch (preferenceId) {
      case "workout_duration":
        return Clock;
      case "workout_frequency":
        return Dumbbell;
      case "workout_location":
        return MapPin;
      case "experience_level":
        return Home;
      default:
        return Clock;
    }
  };

  return (
    <SafeAreaView
      className="flex-1"
      style={{ backgroundColor: colors.background }}
    >
      <StatusBar style={theme === "dark" ? "light" : "dark"} />

      {/* Header */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          paddingHorizontal: 24,
          paddingTop: 20,
          paddingBottom: 40,
        }}
      >
        <TouchableOpacity
          onPress={() => router.push("/onboarding/goals")}
          style={{
            width: 48,
            height: 48,
            borderRadius: 12,
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: colors.cardBackground,
          }}
        >
          <ChevronLeft size={20} color={colors.text} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => router.replace("/dashboard")}>
          <Text
            style={{
              color: colors.textMuted,
              fontSize: 16,
              fontWeight: "500",
            }}
          >
            Skip
          </Text>
        </TouchableOpacity>
      </View>

      {/* Content Container */}
      <View
        style={{
          alignItems: "center",
          paddingHorizontal: 40,
          marginBottom: 40,
        }}
      >
        {/* Icon Container */}
        <View
          style={{
            width: 120,
            height: 120,
            borderRadius: 20,
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: colors.cardBackground,
            marginBottom: 40,
          }}
        >
          <Settings size={48} color={colors.primary} />
        </View>

        {/* Content */}
        <View style={{ alignItems: "center", width: "100%" }}>
          <Text
            style={{
              color: colors.textMuted,
              fontSize: 14,
              fontWeight: "500",
              marginBottom: 12,
              textAlign: "center",
            }}
          >
            Workout Preferences
          </Text>
          <Text
            style={{
              color: colors.text,
              fontSize: 28,
              fontWeight: "bold",
              marginBottom: 20,
              textAlign: "center",
              lineHeight: 34,
            }}
          >
            Set your preferences
          </Text>
          <Text
            style={{
              color: colors.textSecondary,
              fontSize: 16,
              textAlign: "center",
              lineHeight: 24,
              paddingHorizontal: 20,
            }}
          >
            Help us customize your workout experience
          </Text>
        </View>
      </View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="px-6">
          {/* Preferences */}
          <View className="space-y-8">
            {preferences.map((preference) => {
              const IconComponent = getIcon(preference.id);
              const selectedOption = selectedPreferences[preference.id];

              return (
                <View key={preference.id}>
                  <View className="flex-row items-center mb-4">
                    <View
                      className="w-10 h-10 rounded-full items-center justify-center mr-3"
                      style={{ backgroundColor: colors.primary }}
                    >
                      <IconComponent size={20} color={colors.background} />
                    </View>
                    <Text
                      className="text-lg font-semibold flex-1"
                      style={{ color: colors.text }}
                    >
                      {preference.title}
                    </Text>
                  </View>

                  <View className="space-y-3">
                    {preference.options.map((option) => {
                      const isSelected = selectedOption === option;

                      return (
                        <TouchableOpacity
                          key={option}
                          className="p-4 rounded-xl border flex-row items-center justify-between"
                          style={{
                            backgroundColor: isSelected
                              ? colors.primary
                              : colors.cardBackground,
                            borderColor: isSelected
                              ? colors.primary
                              : colors.border,
                          }}
                          onPress={() =>
                            selectPreference(preference.id, option)
                          }
                        >
                          <Text
                            className="text-base font-medium"
                            style={{
                              color: isSelected
                                ? colors.background
                                : colors.text,
                            }}
                          >
                            {option}
                          </Text>
                          <View
                            className="w-5 h-5 rounded-full border-2"
                            style={{
                              backgroundColor: isSelected
                                ? colors.background
                                : "transparent",
                              borderColor: isSelected
                                ? colors.background
                                : colors.border,
                            }}
                          >
                            {isSelected && (
                              <View
                                className="w-2 h-2 rounded-full self-center mt-0.5"
                                style={{ backgroundColor: colors.primary }}
                              />
                            )}
                          </View>
                        </TouchableOpacity>
                      );
                    })}
                  </View>
                </View>
              );
            })}
          </View>
        </View>
      </ScrollView>

      {/* Bottom Actions */}
      <View
        style={{
          paddingHorizontal: 24,
          paddingBottom: 40,
          paddingTop: 30,
        }}
      >
        <TouchableOpacity
          style={{
            width: "100%",
            paddingVertical: 18,
            borderRadius: 12,
            alignItems: "center",
            justifyContent: "center",
            flexDirection: "row",
            backgroundColor: isFormComplete
              ? colors.primary
              : colors.cardBackground,
            opacity: isFormComplete ? 1 : 0.5,
          }}
          onPress={handleFinish}
          disabled={!isFormComplete}
        >
          <Text
            style={{
              fontWeight: "600",
              fontSize: 16,
              marginRight: 8,
              color: isFormComplete ? colors.background : colors.textSecondary,
            }}
          >
            Get Started
          </Text>
          <ChevronRight
            size={18}
            color={isFormComplete ? colors.background : colors.textSecondary}
          />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
