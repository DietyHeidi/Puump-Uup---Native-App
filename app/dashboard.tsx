import { View, Text, ScrollView, TouchableOpacity, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import {
  User,
  TrendingUp,
  Home,
  MapPin,
  Heart,
  Bell,
  Zap,
} from "lucide-react-native";
import { useRouter } from "expo-router";
import { useTheme } from "@/contexts/ThemeContext";
import { useAuth } from "@/contexts/AuthContext";
import {
  MetricCard,
  FilterTabs,
  ProgressCard,
  SectionHeader,
  BottomNavigation,
  MiniBarChart,
  HeartRateLine,
  WorkoutSlider,
} from "@/components/ui";
import React, { useEffect } from "react";

export default function Dashboard() {
  const router = useRouter();
  const { colors, theme } = useTheme();
  const { user, session } = useAuth();

  useEffect(() => {
    if (!session) {
      router.replace("/welcome");
    }
  }, [session, router]);

  return (
    <SafeAreaView
      className="flex-1"
      style={{ backgroundColor: colors.background }}
    >
      <StatusBar style={theme === "dark" ? "light" : "dark"} />

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Greeting & Profile */}
        <View className="flex-row items-center justify-between px-4 mb-6 mt-6">
          <View className="flex-row items-center">
            <Image
              source={{
                uri: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=facearea&facepad=2",
              }}
              className="w-12 h-12 rounded-full mr-3"
            />
            <View>
              <TouchableOpacity onPress={() => router.push("/postonboarding")}>
                <Text
                  className="text-footnote font-medium"
                  style={{ color: colors.primary }}
                >
                  Welcome back,
                </Text>
              </TouchableOpacity>
              <Text
                className="text-headline font-semibold"
                style={{ color: colors.text }}
              >
                {user?.user_metadata?.full_name || user?.email || "User"}
              </Text>
            </View>
          </View>
          <TouchableOpacity
            className="relative"
            onPress={() => router.push("/inbox")}
          >
            <Bell size={24} color={colors.text} />
            <View className="absolute -top-0.5 right-0 w-2 h-2 bg-red-500 rounded-full" />
          </TouchableOpacity>
        </View>

        {/* Health Grade Card */}
        <View
          className="mx-4 mb-6 rounded-xl p-4"
          style={{ backgroundColor: colors.cardBackground }}
        >
          <View className="flex-row items-center justify-between">
            <View className="flex-1 pr-4">
              <Text
                className="text-base font-bold mb-2"
                style={{ color: colors.text }}
              >
                Health Grade
              </Text>
              <Text
                className="text-sm leading-5"
                style={{ color: colors.textSecondary }}
              >
                Perfect progress dude, keep going to apply your fitness activity
              </Text>
            </View>
            <View className="items-center justify-center">
              <View
                className="w-16 h-16 rounded-full border-4 items-center justify-center relative"
                style={{ borderColor: colors.primary }}
              >
                <View
                  className="w-12 h-12 rounded-full border-2 items-center justify-center"
                  style={{ borderColor: colors.border }}
                >
                  <Text
                    className="text-xl font-bold"
                    style={{ color: colors.primary }}
                  >
                    80
                  </Text>
                </View>
              </View>
            </View>
          </View>
        </View>

        {/* Health Metrics Header */}
        <SectionHeader
          title="Health Metrics"
          onActionPress={() => {
            console.log("See All button pressed");
            router.push("/dailyReport");
          }}
        />

        {/* Health Metrics Cards */}
        <View className="flex-row px-4 mb-6 gap-3">
          {/* Blood Pressure Card */}
          <MetricCard
            title="Blood Pressure"
            value="160"
            unit="mg/hg"
            width="flex-1"
          >
            <MiniBarChart barColor={colors.primary} />
          </MetricCard>

          {/* Heart Beat Card */}
          <MetricCard title="Heart beat" value="80" unit="bpm" width="flex-1">
            <HeartRateLine
              lineColor={colors.primary}
              dotColor={colors.primary}
            />
          </MetricCard>
        </View>

        {/* Training Plans Header */}
        <SectionHeader title="Training Plans" />

        {/* Filter Tabs */}
        <FilterTabs
          tabs={[
            { id: "all", label: "All Plans" },
            { id: "beginner", label: "Beginner" },
            { id: "intermediate", label: "Intermediate" },
            { id: "expert", label: "Expert" },
          ]}
        />

        {/* Training Plans Slider */}
        <WorkoutSlider />

        {/* Bottom spacing for navigation */}
        <View className="h-20" />
      </ScrollView>

      {/* Bottom Navigation */}
      <BottomNavigation
        activeTab="home"
        items={[
          { id: "home", icon: Home },
          { id: "heart", icon: Heart, onPress: () => router.push("/tracking") },
          {
            id: "journey",
            icon: MapPin,
            onPress: () => router.push("/journey"),
          },
          { id: "user", icon: User, onPress: () => router.push("/settings") },
        ]}
        centerButtonAction={() => {
          console.log("Center button pressed - Hardware Control");
          router.push("/hardwareControl");
        }}
        centerButtonIcon={Zap}
      />
    </SafeAreaView>
  );
}
