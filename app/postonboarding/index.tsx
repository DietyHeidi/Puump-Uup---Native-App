import {
  View,
  Text,
  TouchableOpacity,
  Dimensions,
  FlatList,
  ViewToken,
  TextInput,
  ScrollView,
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
  User,
  Ruler,
  Scale,
  Zap,
  Heart,
  Dumbbell,
  Check,
} from "lucide-react-native";
import { DateOfBirthPicker } from "@/components/ui";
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
    id: "personal-info",
    icon: User,
    title: "Personal Information",
    subtitle: "Tell us about yourself",
    description:
      "Help us personalize your fitness journey by providing some basic information about yourself.",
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

interface FitnessGoal {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<any>;
}

const fitnessGoals: FitnessGoal[] = [
  {
    id: "lose-weight",
    title: "Lose Weight",
    description: "Burn calories and shed pounds with targeted workouts",
    icon: Zap,
  },
  {
    id: "build-muscle",
    title: "Build Muscle",
    description: "Gain strength and muscle mass with resistance training",
    icon: Dumbbell,
  },
  {
    id: "improve-health",
    title: "Improve Health",
    description: "Enhance cardiovascular health and overall wellness",
    icon: Heart,
  },
];

export default function PostOnboardingScreen() {
  const router = useRouter();
  const { colors, theme } = useTheme();
  const flatListRef = useRef<FlatList>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Personal information state
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");

  // Goals selection state
  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);

  const isFirstSlide = currentIndex === 0;
  const isLastSlide = currentIndex === onboardingSlides.length - 1;

  const handleViewableItemsChanged = useCallback(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      if (viewableItems.length > 0) {
        const index = viewableItems[0].index;
        if (index !== null) {
          setCurrentIndex(index);
        }
      }
    },
    [],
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
      router.push("/dashboard");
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
    router.push("/dashboard");
  }, [router]);

  const toggleGoalSelection = useCallback((goalId: string) => {
    setSelectedGoals((prev) => {
      if (prev.includes(goalId)) {
        return prev.filter((id) => id !== goalId);
      } else if (prev.length < 3) {
        return [...prev, goalId];
      }
      return prev;
    });
  }, []);

  const renderSlide = ({ item }: { item: OnboardingSlide }) => {
    const IconComponent = item.icon;

    // Special rendering for personal info slide
    if (item.id === "personal-info") {
      return (
        <ScrollView
          style={{
            width: SCREEN_WIDTH,
            flex: 1,
          }}
          contentContainerStyle={{
            alignItems: "center",
            paddingHorizontal: 40,
            paddingVertical: 40,
          }}
          showsVerticalScrollIndicator={false}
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
              marginBottom: 30,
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
          </View>

          {/* Personal Information Form */}
          <View
            style={{
              width: "100%",
              paddingHorizontal: 24,
              marginTop: 8,
            }}
          >
            {/* Form Container */}
            <View
              style={{
                backgroundColor: colors.cardBackground,
                borderRadius: 16,
                padding: 24,
                shadowColor: colors.text,
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.1,
                shadowRadius: 8,
                elevation: 4,
              }}
            >
              {/* Date of Birth Input */}
              <View style={{ marginBottom: 24 }}>
                <Text
                  style={{
                    color: colors.text,
                    fontSize: 14,
                    fontWeight: "600",
                    marginBottom: 8,
                    textAlign: "left",
                    letterSpacing: 0.5,
                  }}
                >
                  DATE OF BIRTH
                </Text>
                <DateOfBirthPicker
                  value={dateOfBirth}
                  onDateChange={setDateOfBirth}
                  placeholder="DD/MM/YYYY"
                />
              </View>

              {/* Height and Weight Row */}
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  gap: 16,
                }}
              >
                {/* Height Input */}
                <View style={{ flex: 1 }}>
                  <Text
                    style={{
                      color: colors.text,
                      fontSize: 14,
                      fontWeight: "600",
                      marginBottom: 8,
                      textAlign: "left",
                      letterSpacing: 0.5,
                    }}
                  >
                    HEIGHT (CM)
                  </Text>
                  <View
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      backgroundColor: colors.background,
                      borderRadius: 12,
                      paddingHorizontal: 16,
                      paddingVertical: 16,
                      borderWidth: 1,
                      borderColor: height
                        ? colors.primary
                        : colors.border || "rgba(255,255,255,0.1)",
                    }}
                  >
                    <Ruler
                      size={20}
                      color={colors.textSecondary}
                      style={{ marginRight: 12 }}
                    />
                    <TextInput
                      style={{
                        flex: 1,
                        color: colors.text,
                        fontSize: 16,
                        fontWeight: "400",
                      }}
                      placeholder="170"
                      placeholderTextColor={colors.textSecondary}
                      value={height}
                      onChangeText={setHeight}
                      keyboardType="numeric"
                      maxLength={3}
                    />
                  </View>
                </View>

                {/* Weight Input */}
                <View style={{ flex: 1 }}>
                  <Text
                    style={{
                      color: colors.text,
                      fontSize: 14,
                      fontWeight: "600",
                      marginBottom: 8,
                      textAlign: "left",
                      letterSpacing: 0.5,
                    }}
                  >
                    WEIGHT (KG)
                  </Text>
                  <View
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      backgroundColor: colors.background,
                      borderRadius: 12,
                      paddingHorizontal: 16,
                      paddingVertical: 16,
                      borderWidth: 1,
                      borderColor: weight
                        ? colors.primary
                        : colors.border || "rgba(255,255,255,0.1)",
                    }}
                  >
                    <Scale
                      size={20}
                      color={colors.textSecondary}
                      style={{ marginRight: 12 }}
                    />
                    <TextInput
                      style={{
                        flex: 1,
                        color: colors.text,
                        fontSize: 16,
                        fontWeight: "400",
                      }}
                      placeholder="70"
                      placeholderTextColor={colors.textSecondary}
                      value={weight}
                      onChangeText={setWeight}
                      keyboardType="numeric"
                      maxLength={3}
                    />
                  </View>
                </View>
              </View>
            </View>
          </View>
        </ScrollView>
      );
    }

    // Special rendering for goals slide
    if (item.id === "goals") {
      return (
        <ScrollView
          style={{
            width: SCREEN_WIDTH,
            flex: 1,
          }}
          contentContainerStyle={{
            alignItems: "center",
            paddingHorizontal: 40,
            paddingVertical: 40,
            flexGrow: 1,
          }}
          showsVerticalScrollIndicator={false}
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
              marginBottom: 30,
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
          </View>

          {/* Goals Selection with Description */}
          <View
            style={{
              width: "100%",
              paddingHorizontal: 8,
              marginTop: 8,
              flex: 1,
            }}
          >
            <ScrollView
              style={{
                flex: 1,
              }}
              contentContainerStyle={{
                paddingTop: 8,
                paddingBottom: 40,
                flexGrow: 1,
              }}
              showsVerticalScrollIndicator={false}
            >
              <Text
                style={{
                  color: colors.textSecondary,
                  fontSize: 16,
                  textAlign: "center",
                  lineHeight: 24,
                  paddingHorizontal: 20,
                  marginBottom: 24,
                }}
              >
                Choose your fitness goals (up to 3)
              </Text>

              {/* Goals List as Unified Block */}
              <View
                style={{
                  borderWidth: 1,
                  borderColor: colors.border || "rgba(255,255,255,0.1)",
                  borderRadius: 12,
                  overflow: "hidden",
                  backgroundColor: colors.cardBackground,
                }}
              >
                {fitnessGoals.map((goal, index) => {
                  const GoalIcon = goal.icon;
                  const isSelected = selectedGoals.includes(goal.id);
                  const isFirst = index === 0;
                  const isLast = index === fitnessGoals.length - 1;
                  const isMiddle = !isFirst && !isLast;

                  return (
                    <TouchableOpacity
                      key={goal.id}
                      style={{
                        backgroundColor: isSelected
                          ? colors.primary
                          : colors.cardBackground,
                        borderTopLeftRadius: isFirst ? 11 : 0,
                        borderTopRightRadius: isFirst ? 11 : 0,
                        borderBottomLeftRadius: isLast ? 11 : 0,
                        borderBottomRightRadius: isLast ? 11 : 0,
                        padding: 20,
                        flexDirection: "row",
                        alignItems: "center",
                        borderBottomWidth: isLast ? 0 : 1,
                        borderBottomColor:
                          colors.border || "rgba(255,255,255,0.1)",
                      }}
                      onPress={() => toggleGoalSelection(goal.id)}
                    >
                      {/* Checkbox Style Selector */}
                      <View
                        style={{
                          width: 24,
                          height: 24,
                          borderRadius: 4,
                          borderWidth: 2,
                          borderColor: isSelected
                            ? colors.background
                            : colors.border || "rgba(255,255,255,0.3)",
                          alignItems: "center",
                          justifyContent: "center",
                          marginRight: 16,
                          backgroundColor: isSelected
                            ? colors.background
                            : "transparent",
                        }}
                      >
                        {isSelected && (
                          <Check
                            size={14}
                            color={colors.primary}
                            strokeWidth={3}
                          />
                        )}
                      </View>

                      {/* Goal Content */}
                      <View style={{ flex: 1 }}>
                        <Text
                          style={{
                            color: isSelected ? colors.background : colors.text,
                            fontSize: 18,
                            fontWeight: "600",
                            marginBottom: 4,
                          }}
                        >
                          {goal.title}
                        </Text>
                        <Text
                          style={{
                            color: isSelected
                              ? colors.background + "CC"
                              : colors.textSecondary,
                            fontSize: 14,
                            lineHeight: 20,
                          }}
                        >
                          {goal.description}
                        </Text>
                      </View>

                      {/* Goal Icon */}
                      <View
                        style={{
                          width: 32,
                          height: 32,
                          borderRadius: 8,
                          backgroundColor: isSelected
                            ? colors.background + "20"
                            : colors.primary + "15",
                          alignItems: "center",
                          justifyContent: "center",
                          marginLeft: 12,
                        }}
                      >
                        <GoalIcon
                          size={18}
                          color={
                            isSelected ? colors.background : colors.primary
                          }
                        />
                      </View>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </ScrollView>
          </View>
        </ScrollView>
      );
    }

    // Default rendering for other slides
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
            {isLastSlide ? "Complete Setup" : "Continue"}
          </Text>
          <ChevronRight size={18} color={colors.background} />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
