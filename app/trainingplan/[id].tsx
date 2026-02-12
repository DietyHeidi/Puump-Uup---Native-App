import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import {
  ArrowLeft,
  Clock,
  Flame,
  Heart,
  Play,
  Plus,
  Share,
  Star,
} from "lucide-react-native";
import { useTheme } from "@/contexts/ThemeContext";
import React from "react";

interface Exercise {
  id: string;
  name: string;
  duration: string;
  calories: string;
  image: string;
}

interface TrainingPlan {
  id: string;
  title: string;
  duration: string;
  calories: string;
  rating: number;
  description: string;
  image: string;
  exercises: Exercise[];
}

const trainingPlans: Record<string, TrainingPlan> = {
  "1": {
    id: "1",
    title: "Arm and abdominal strengthening",
    duration: "1h 35min",
    calories: "350 Kcal",
    rating: 4.9,
    description:
      "Improve your body shape to be more ideal with various tutorial videos for you that can help achieve your dream body shape.",
    image:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop",
    exercises: [
      {
        id: "1",
        name: "Arm Exercise",
        duration: "10 Min",
        calories: "210 Kcal",
        image:
          "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop",
      },
      {
        id: "2",
        name: "Stomach Exercise",
        duration: "15 Min",
        calories: "195 Kcal",
        image:
          "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=300&fit=crop",
      },
      {
        id: "3",
        name: "Stretching Exercise",
        duration: "8 Min",
        calories: "95 Kcal",
        image:
          "https://images.unsplash.com/photo-1506629905607-d405d7d3b0d2?w=400&h=300&fit=crop",
      },
    ],
  },
  "2": {
    id: "2",
    title: "Upper Body Strength",
    duration: "45min",
    calories: "280 Kcal",
    rating: 4.7,
    description:
      "Build upper body strength with targeted exercises focusing on arms, shoulders, chest, and back muscles for a complete workout.",
    image:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop",
    exercises: [
      {
        id: "1",
        name: "Push-ups",
        duration: "12 Min",
        calories: "120 Kcal",
        image:
          "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop",
      },
      {
        id: "2",
        name: "Pull-ups",
        duration: "10 Min",
        calories: "100 Kcal",
        image:
          "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=300&fit=crop",
      },
      {
        id: "3",
        name: "Shoulder Press",
        duration: "8 Min",
        calories: "60 Kcal",
        image:
          "https://images.unsplash.com/photo-1506629905607-d405d7d3b0d2?w=400&h=300&fit=crop",
      },
    ],
  },
  "3": {
    id: "3",
    title: "Cardio Blast",
    duration: "30min",
    calories: "320 Kcal",
    rating: 4.8,
    description:
      "High-intensity cardio workout designed to boost your heart rate, burn calories, and improve cardiovascular endurance.",
    image:
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&h=600&fit=crop",
    exercises: [
      {
        id: "1",
        name: "Jumping Jacks",
        duration: "5 Min",
        calories: "80 Kcal",
        image:
          "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop",
      },
      {
        id: "2",
        name: "Burpees",
        duration: "8 Min",
        calories: "140 Kcal",
        image:
          "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=300&fit=crop",
      },
      {
        id: "3",
        name: "Mountain Climbers",
        duration: "7 Min",
        calories: "100 Kcal",
        image:
          "https://images.unsplash.com/photo-1506629905607-d405d7d3b0d2?w=400&h=300&fit=crop",
      },
    ],
  },
  "4": {
    id: "4",
    title: "Core & Abs",
    duration: "25min",
    calories: "180 Kcal",
    rating: 4.6,
    description:
      "Strengthen your core with targeted abdominal exercises that will help you build a strong foundation and improve stability.",
    image:
      "https://images.unsplash.com/photo-1506629905607-d405d7d3b0d2?w=800&h=600&fit=crop",
    exercises: [
      {
        id: "1",
        name: "Plank Hold",
        duration: "8 Min",
        calories: "60 Kcal",
        image:
          "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop",
      },
      {
        id: "2",
        name: "Crunches",
        duration: "10 Min",
        calories: "70 Kcal",
        image:
          "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=300&fit=crop",
      },
      {
        id: "3",
        name: "Russian Twists",
        duration: "7 Min",
        calories: "50 Kcal",
        image:
          "https://images.unsplash.com/photo-1506629905607-d405d7d3b0d2?w=400&h=300&fit=crop",
      },
    ],
  },
};

export default function TrainingPlanDetails() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { colors, theme } = useTheme();
  const screenHeight = Dimensions.get("window").height;

  const plan = trainingPlans[id || "1"];

  if (!plan) {
    return (
      <SafeAreaView
        className="flex-1 justify-center items-center"
        style={{ backgroundColor: colors.background }}
      >
        <Text style={{ color: colors.text }}>Training plan not found</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      className="flex-1"
      style={{ backgroundColor: colors.background }}
    >
      <StatusBar style={theme === "dark" ? "light" : "dark"} />

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Hero Image with Overlay */}
        <View className="relative" style={{ height: screenHeight * 0.5 }}>
          <Image
            source={{ uri: plan.image }}
            className="w-full h-full"
            resizeMode="cover"
          />
          {/* Dark overlay */}
          <View className="absolute inset-0 bg-black/40" />

          {/* Gradient overlay for smooth transition */}
          <LinearGradient
            colors={[
              "rgba(0,0,0,0)",
              "rgba(0,0,0,0.3)",
              "rgba(0,0,0,0.7)",
              colors.background,
            ]}
            locations={[0, 0.4, 0.7, 1]}
            className="absolute bottom-0 left-0 right-0"
            style={{ height: 120 }}
          />

          {/* Header Controls */}
          <View className="absolute top-12 left-0 right-0 flex-row justify-between items-center px-4">
            <TouchableOpacity
              onPress={() => router.back()}
              className="w-10 h-10 rounded-full bg-black/30 items-center justify-center"
            >
              <ArrowLeft size={20} color="white" />
            </TouchableOpacity>
            <TouchableOpacity className="w-10 h-10 rounded-full bg-black/30 items-center justify-center">
              <Heart size={20} color="white" />
            </TouchableOpacity>
          </View>

          {/* Title and Stats Overlay */}
          <View className="absolute bottom-0 left-0 right-0 p-6">
            <Text className="text-white text-2xl font-bold mb-2">
              {plan.title}
            </Text>
            <View className="flex-row items-center mb-4">
              <View className="flex-row items-center mr-6">
                <Clock size={16} color="white" className="mr-2" />
                <Text className="text-white text-sm ml-1">{plan.duration}</Text>
              </View>
              <View className="flex-row items-center mr-6">
                <Flame size={16} color="white" className="mr-2" />
                <Text className="text-white text-sm ml-1">{plan.calories}</Text>
              </View>
              <View className="flex-row items-center">
                <Star size={16} color="#FFD700" className="mr-2" />
                <Text className="text-white text-sm ml-1">{plan.rating}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Content Section */}
        <View className="px-6 py-6">
          {/* Description */}
          <Text
            className="text-base leading-6 mb-6"
            style={{ color: colors.textSecondary }}
          >
            {plan.description}
          </Text>

          {/* Action Buttons */}
          <View className="flex-row gap-4 mb-8">
            <TouchableOpacity
              className="flex-1 py-4 rounded-xl items-center justify-center"
              style={{ backgroundColor: colors.primary }}
              onPress={() => {
                console.log("Start workout pressed");
                // Navigate to workout session
              }}
            >
              <View className="flex-row items-center">
                <Play size={20} color="#000000" className="mr-2" />
                <Text
                  className="font-semibold text-base ml-2"
                  style={{ color: "#000000" }}
                >
                  Start Workout
                </Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity
              className="px-6 py-4 rounded-xl items-center justify-center border"
              style={{
                backgroundColor: colors.cardBackground,
                borderColor: colors.border,
              }}
            >
              <Plus size={20} color={colors.text} />
            </TouchableOpacity>
            <TouchableOpacity
              className="px-6 py-4 rounded-xl items-center justify-center border"
              style={{
                backgroundColor: colors.cardBackground,
                borderColor: colors.border,
              }}
            >
              <Share size={20} color={colors.text} />
            </TouchableOpacity>
          </View>

          {/* Episodes Section */}
          <View className="mb-6">
            <View className="flex-row justify-between items-center mb-4">
              <Text
                className="text-xl font-bold"
                style={{ color: colors.text }}
              >
                Episodes
              </Text>
              <Text className="text-sm" style={{ color: colors.textSecondary }}>
                1-{plan.exercises.length}
              </Text>
            </View>

            {/* Exercise List */}
            {plan.exercises.map((exercise, index) => (
              <TouchableOpacity
                key={exercise.id}
                className="flex-row items-center mb-4 p-4 rounded-xl"
                style={{ backgroundColor: colors.cardBackground }}
                onPress={() => {
                  console.log(`Exercise ${exercise.name} pressed`);
                  // Navigate to exercise details or start exercise
                }}
              >
                <Image
                  source={{ uri: exercise.image }}
                  className="w-16 h-16 rounded-lg mr-4"
                  resizeMode="cover"
                />
                <View className="flex-1">
                  <Text
                    className="text-base font-semibold mb-1"
                    style={{ color: colors.text }}
                  >
                    {exercise.name}
                  </Text>
                  <View className="flex-row items-center">
                    <View className="flex-row items-center mr-4">
                      <Clock size={12} color={colors.textSecondary} />
                      <Text
                        className="text-xs ml-1"
                        style={{ color: colors.textSecondary }}
                      >
                        {exercise.duration}
                      </Text>
                    </View>
                    <View className="flex-row items-center">
                      <Flame size={12} color={colors.textSecondary} />
                      <Text
                        className="text-xs ml-1"
                        style={{ color: colors.textSecondary }}
                      >
                        {exercise.calories}
                      </Text>
                    </View>
                  </View>
                </View>
                <View
                  className="w-8 h-8 rounded-full items-center justify-center"
                  style={{ backgroundColor: colors.primary }}
                >
                  <Play size={12} color="#000000" />
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
