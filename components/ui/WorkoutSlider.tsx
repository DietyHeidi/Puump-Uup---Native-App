import {
  ScrollView,
  View,
  Dimensions,
  TouchableOpacity,
  Text,
  Image,
} from "react-native";
import WorkoutCard from "./WorkoutCard";
import CompactCard from "./CompactCard";
import { useTheme } from "@/contexts/ThemeContext";
import { useRouter } from "expo-router";
import React from "react";

interface WorkoutItem {
  id: string;
  title: string;
  subtitle: string;
  rating: number;
  imageUrl?: string;
  onPress?: () => void;
}

interface WorkoutSliderProps {
  workouts?: WorkoutItem[];
}

export default function WorkoutSlider({
  workouts = [
    {
      id: "1",
      title: "Full Body workout",
      subtitle: "24 Task",
      rating: 4.9,
    },
    {
      id: "2",
      title: "Upper Body Strength",
      subtitle: "18 Task",
      rating: 4.7,
      imageUrl:
        "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop",
    },
    {
      id: "3",
      title: "Cardio Blast",
      subtitle: "15 Task",
      rating: 4.8,
      imageUrl:
        "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=300&fit=crop",
    },
    {
      id: "4",
      title: "Core & Abs",
      subtitle: "12 Task",
      rating: 4.6,
      imageUrl:
        "https://images.unsplash.com/photo-1506629905607-d405d7d3b0d2?w=400&h=300&fit=crop",
    },
  ],
}: WorkoutSliderProps) {
  const { colors } = useTheme();
  const router = useRouter();
  const screenWidth = Dimensions.get("window").width;
  const cardWidth = screenWidth; // Full width cards

  return (
    <View style={{ backgroundColor: colors.background }}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToInterval={cardWidth}
        snapToAlignment="start"
        decelerationRate="fast"
        pagingEnabled={true}
        contentContainerStyle={{
          paddingHorizontal: 0,
        }}
      >
        {workouts.map((workout, index) => {
          // Special layout for slide 2 (index 1) - Grid Layout: 2 columns, 2 rows
          // Card1 Card2
          // Card1 Card3
          if (index === 1) {
            return (
              <View key={workout.id} style={{ width: cardWidth }}>
                <View
                  className="h-80 px-4"
                  style={{
                    flexDirection: "row",
                    gap: 16,
                    height: 320,
                  }}
                >
                  {/* Column 1: Portrait Card spanning both rows */}
                  <View style={{ flex: 1 }}>
                    <TouchableOpacity
                      className="flex-1 rounded-xl overflow-hidden"
                      style={{ backgroundColor: colors.cardBackground }}
                      onPress={() => router.push(`/trainingplan/${workout.id}`)}
                      activeOpacity={0.8}
                    >
                      <View className="flex-1 bg-gray-600 relative">
                        {workout.imageUrl ? (
                          <Image
                            source={{ uri: workout.imageUrl }}
                            className="w-full h-full"
                            resizeMode="cover"
                          />
                        ) : (
                          <View className="w-full h-full bg-gray-600" />
                        )}
                        <View className="absolute inset-0 bg-gradient-to-b from-transparent to-black/20" />
                        <View
                          className="absolute top-3 left-3 px-2 py-1 rounded-lg flex-row items-center"
                          style={{ backgroundColor: colors.overlay }}
                        >
                          <Text
                            className="text-xs mr-1"
                            style={{ color: colors.primary }}
                          >
                            ⭐
                          </Text>
                          <Text
                            className="text-xs font-medium"
                            style={{ color: colors.text }}
                          >
                            {workout.rating}
                          </Text>
                        </View>
                      </View>
                      <View className="p-4">
                        <Text
                          className="text-lg font-bold mb-1"
                          style={{ color: colors.text }}
                        >
                          {workout.title}
                        </Text>
                        <Text
                          className="text-sm"
                          style={{ color: colors.textSecondary }}
                        >
                          {workout.subtitle}
                        </Text>
                      </View>
                    </TouchableOpacity>
                  </View>

                  {/* Column 2: Two compact cards stacked */}
                  <View style={{ flex: 1, flexDirection: "column", gap: 16 }}>
                    {/* Row 1: Card 2 */}
                    <View style={{ flex: 1 }}>
                      <CompactCard
                        title="Quick HIIT"
                        subtitle="8 Tasks"
                        rating={4.8}
                        imageUrl="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop"
                        onPress={() => router.push("/trainingplan/5")}
                      />
                    </View>
                    {/* Row 2: Card 3 */}
                    <View style={{ flex: 1 }}>
                      <CompactCard
                        title="Yoga Flow"
                        subtitle="6 Tasks"
                        rating={4.6}
                        imageUrl="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=300&fit=crop"
                        onPress={() => router.push("/trainingplan/6")}
                      />
                    </View>
                  </View>
                </View>
              </View>
            );
          }

          // Default layout for other slides
          return (
            <View key={workout.id} style={{ width: cardWidth, height: 320 }}>
              <WorkoutCard
                title={workout.title}
                subtitle={workout.subtitle}
                rating={workout.rating}
                imageUrl={workout.imageUrl}
                onPress={() => router.push(`/trainingplan/${workout.id}`)}
              />
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
}
