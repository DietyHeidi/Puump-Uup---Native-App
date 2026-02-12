import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import {
  ChevronLeft,
  ChevronRight,
  Target,
  TrendingUp,
  Heart,
  Zap,
} from "lucide-react-native";
import { useRouter } from "expo-router";
import { useTheme } from "@/contexts/ThemeContext";
import React, { useState } from "react";

interface Goal {
  id: string;
  title: string;
  description: string;
  icon: any;
}

const goals: Goal[] = [
  {
    id: "weight_loss",
    title: "Weight Loss",
    description: "Lose weight and get in shape",
    icon: TrendingUp,
  },
  {
    id: "muscle_gain",
    title: "Muscle Gain",
    description: "Build muscle and strength",
    icon: Zap,
  },
  {
    id: "endurance",
    title: "Endurance",
    description: "Improve cardiovascular health",
    icon: Heart,
  },
  {
    id: "general_fitness",
    title: "General Fitness",
    description: "Stay active and healthy",
    icon: Target,
  },
];

export default function GoalsScreen() {
  const router = useRouter();
  const { colors, theme } = useTheme();
  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);

  const toggleGoal = (goalId: string) => {
    setSelectedGoals((prev) =>
      prev.includes(goalId)
        ? prev.filter((id) => id !== goalId)
        : [...prev, goalId],
    );
  };

  const handleContinue = () => {
    // TODO: Save selected goals to storage or context
    router.push("/onboarding/preferences");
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
          onPress={() => router.push("/onboarding/age")}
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
        <TouchableOpacity onPress={() => router.push("/dashboard")}>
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
          <Target size={48} color={colors.primary} />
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
            Fitness Goals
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
            What are your fitness goals?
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
            Select one or more goals to personalize your experience
          </Text>
        </View>
      </View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="px-6">
          {/* Goals List */}
          <View className="space-y-4">
            {goals.map((goal) => {
              const isSelected = selectedGoals.includes(goal.id);
              const IconComponent = goal.icon;

              return (
                <TouchableOpacity
                  key={goal.id}
                  className="p-4 rounded-xl border flex-row items-center"
                  style={{
                    backgroundColor: isSelected
                      ? colors.primary
                      : colors.cardBackground,
                    borderColor: isSelected ? colors.primary : colors.border,
                  }}
                  onPress={() => toggleGoal(goal.id)}
                >
                  <View
                    className="w-12 h-12 rounded-full items-center justify-center mr-4"
                    style={{
                      backgroundColor: isSelected
                        ? colors.background
                        : colors.primary,
                    }}
                  >
                    <IconComponent
                      size={24}
                      color={isSelected ? colors.primary : colors.background}
                    />
                  </View>
                  <View className="flex-1">
                    <Text
                      className="text-lg font-semibold mb-1"
                      style={{
                        color: isSelected ? colors.background : colors.text,
                      }}
                    >
                      {goal.title}
                    </Text>
                    <Text
                      className="text-sm"
                      style={{
                        color: isSelected
                          ? colors.background
                          : colors.textSecondary,
                      }}
                    >
                      {goal.description}
                    </Text>
                  </View>
                </TouchableOpacity>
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
            backgroundColor: colors.primary,
            opacity: 1,
          }}
          onPress={handleContinue}
          disabled={false}
        >
          <Text
            style={{
              fontWeight: "600",
              fontSize: 16,
              marginRight: 8,
              color: colors.background,
            }}
          >
            Continue
          </Text>
          <ChevronRight size={18} color={colors.background} />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
