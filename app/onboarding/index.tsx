import {
  View,
  Text,
  TouchableOpacity,
  Dimensions,
  FlatList,
  ViewToken,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import {
  Activity,
  Target,
  TrendingUp,
  Users,
  ChevronRight,
  ChevronLeft,
} from "lucide-react-native";
import { useRouter } from "expo-router";
import { useTheme } from "@/contexts/ThemeContext";
import React, { useState, useRef, useCallback } from "react";

interface OnboardingSlide {
  id: string;
  icon: React.ComponentType<any>;
  title: string;
  subtitle: string;
  description: string;
  color: string;
}

const onboardingSlides: OnboardingSlide[] = [
  {
    id: "track",
    icon: Activity,
    title: "Track Your Fitness",
    subtitle: "Monitor Progress",
    description:
      "Keep track of your workouts, health metrics, and daily activities all in one place. See your progress over time with detailed analytics.",
    color: "primary",
  },
  {
    id: "goals",
    icon: Target,
    title: "Achieve Your Goals",
    subtitle: "Stay Motivated",
    description:
      "Set personalized fitness goals and get guided workouts tailored to your needs. Stay motivated with achievement badges and progress tracking.",
    color: "primary",
  },
  {
    id: "insights",
    icon: TrendingUp,
    title: "Smart Insights",
    subtitle: "Data-Driven Results",
    description:
      "Get intelligent insights about your fitness journey. Understand your patterns, optimize your workouts, and make data-driven decisions.",
    color: "primary",
  },
  {
    id: "community",
    icon: Users,
    title: "Join the Community",
    subtitle: "Stay Connected",
    description:
      "Connect with like-minded fitness enthusiasts. Share your progress, get support, and stay motivated together on your fitness journey.",
    color: "primary",
  },
];

const { width: SCREEN_WIDTH } = Dimensions.get("window");

export default function OnboardingScreen() {
  const router = useRouter();
  const { colors, theme } = useTheme();
  const flatListRef = useRef<FlatList>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const isFirstSlide = currentIndex === 0;
  const isLastSlide = currentIndex === onboardingSlides.length - 1;

  const handleViewableItemsChanged = useCallback(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      if (viewableItems.length > 0) {
        const index = viewableItems[0].index;
        if (index !== null && index !== currentIndex) {
          setCurrentIndex(index);
        }
      }
    },
    [currentIndex],
  );

  const viewabilityConfig = {
    itemVisiblePercentThreshold: 50,
  };

  const goToSlide = useCallback((index: number) => {
    if (flatListRef.current && index >= 0 && index < onboardingSlides.length) {
      flatListRef.current.scrollToIndex({ index, animated: true });
      setCurrentIndex(index);
    }
  }, []);

  const handleNext = useCallback(() => {
    if (isLastSlide) {
      router.push("/auth/signup");
    } else {
      goToSlide(currentIndex + 1);
    }
  }, [isLastSlide, currentIndex, goToSlide, router]);

  const handlePrevious = useCallback(() => {
    if (!isFirstSlide) {
      goToSlide(currentIndex - 1);
    }
  }, [isFirstSlide, currentIndex, goToSlide]);

  const handleSkip = useCallback(() => {
    router.push("/auth/signup");
  }, [router]);

  const renderSlide = ({ item }: { item: OnboardingSlide }) => {
    const IconComponent = item.icon;
    return (
      <View
        style={{
          width: SCREEN_WIDTH,
          flex: 1,
          alignItems: "center",
          justifyContent: "center",
          paddingHorizontal: 40,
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
          <IconComponent size={48} color={colors.primary} />
        </View>

        {/* Content Container */}
        <View
          style={{
            alignItems: "center",
            width: "100%",
            maxWidth: SCREEN_WIDTH - 80,
          }}
        >
          <Text
            style={{
              color: colors.textMuted,
              fontSize: 14,
              fontWeight: "500",
              marginBottom: 12,
              textAlign: "center",
            }}
          >
            {item.subtitle}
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
            {item.title}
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
            {item.description}
          </Text>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: colors.background,
      }}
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
          onPress={handlePrevious}
          style={{
            width: 48,
            height: 48,
            borderRadius: 12,
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: colors.cardBackground,
            opacity: isFirstSlide ? 0.3 : 1,
          }}
          disabled={isFirstSlide}
        >
          <ChevronLeft size={20} color={colors.text} />
        </TouchableOpacity>
        <TouchableOpacity onPress={handleSkip}>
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

      {/* Progress Indicators */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "center",
          alignItems: "center",
          paddingHorizontal: 24,
          marginBottom: 50,
        }}
      >
        {onboardingSlides.map((_, index) => {
          const isActive = index === currentIndex;
          return (
            <TouchableOpacity
              key={index}
              style={{ marginHorizontal: 6 }}
              onPress={() => goToSlide(index)}
            >
              <View
                style={{
                  height: 8,
                  width: isActive ? 32 : 8,
                  borderRadius: 4,
                  backgroundColor: isActive ? colors.primary : colors.border,
                }}
              />
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Slides Container */}
      <View style={{ flex: 1 }}>
        <FlatList
          ref={flatListRef}
          data={onboardingSlides}
          renderItem={renderSlide}
          keyExtractor={(item) => item.id}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onViewableItemsChanged={handleViewableItemsChanged}
          viewabilityConfig={viewabilityConfig}
          bounces={false}
          scrollEventThrottle={16}
          decelerationRate="fast"
          snapToAlignment="start"
          snapToInterval={SCREEN_WIDTH}
          getItemLayout={(_, index) => ({
            length: SCREEN_WIDTH,
            offset: SCREEN_WIDTH * index,
            index,
          })}
        />
      </View>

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
          }}
          onPress={handleNext}
        >
          <Text
            style={{
              fontWeight: "600",
              fontSize: 16,
              marginRight: 8,
              color: colors.background,
            }}
          >
            {isLastSlide ? "Get Started" : "Continue"}
          </Text>
          <ChevronRight size={18} color={colors.background} />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
