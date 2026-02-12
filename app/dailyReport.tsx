import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import {
  ChevronLeft,
  Calendar,
  Flame,
  Scale,
  Activity,
  Heart,
} from "lucide-react-native";
import { useRouter } from "expo-router";
import { useTheme } from "@/contexts/ThemeContext";
import {
  Header,
  MetricCard,
  FilterTabs,
  SectionHeader,
  MiniBarChart,
  HeartRateLine,
  NumberSlider,
} from "@/components/ui";
import React from "react";

export default function DailyReport() {
  const router = useRouter();
  const { colors, theme } = useTheme();

  const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const chartData = [20, 35, 45, 60, 40, 25, 30];

  return (
    <SafeAreaView
      className="flex-1"
      style={{ backgroundColor: colors.background }}
    >
      <StatusBar style={theme === "dark" ? "light" : "dark"} />

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Navigation Header */}
        <Header
          title="Daily Report"
          onBackPress={() => router.push("/dashboard")}
          rightIcon={<Calendar size={24} color={colors.text} />}
        />

        {/* Number Slider */}
        <NumberSlider startNumber={1} totalNumbers={20} visibleCount={5} />

        {/* Running Progress Card */}
        <ProgressCard
          emoji="🏃"
          title="Your progress"
          subtitle="1 Days • 8 KM • 1h:12m:34s"
        />

        {/* Health Metrics Section */}
        <SectionHeader title="Health Metrics" showAction={false} />

        <View className="px-4 mb-6">
          <View className="flex-row flex-wrap justify-between">
            {/* Calories Card */}
            <MetricCard
              title="Calories"
              value="620.98"
              unit="Kcal"
              icon={Flame}
              iconColor={colors.primary}
            />

            {/* Weight Card */}
            <MetricCard
              title="Weight"
              value="70.98"
              unit="kg"
              icon={Scale}
              iconColor={colors.primary}
            />

            {/* Blood Pressure Card */}
            <MetricCard
              title="Blood Pressure"
              value="120"
              unit="mg/hg"
              icon={Activity}
              iconColor={colors.primary}
            >
              <MiniBarChart barColor={colors.primary} />
            </MetricCard>

            {/* Heart Beat Card */}
            <MetricCard
              title="Heart Beat"
              value="80"
              unit="bpm"
              icon={Heart}
              iconColor={colors.primary}
            >
              <HeartRateLine
                lineColor={colors.primary}
                dotColor={colors.primary}
              />
            </MetricCard>
          </View>
        </View>

        {/* Workout Chart Section */}
        <View className="px-4 mb-8">
          <SectionHeader title="Workout" showAction={false} />

          {/* Tabs */}
          <FilterTabs
            tabs={[
              { id: "week", label: "Week" },
              { id: "day", label: "Day" },
              { id: "month", label: "Month" },
            ]}
            activeTab="week"
          />

          {/* Chart */}
          <View
            className="rounded-xl p-4"
            style={{ backgroundColor: colors.cardBackground }}
          >
            <View className="h-32 relative">
              {/* Grid Lines */}
              <View className="absolute inset-0">
                {[0, 1, 2, 3, 4].map((line) => (
                  <View
                    key={line}
                    className="absolute left-0 right-0 h-px"
                    style={{
                      backgroundColor: colors.border,
                      top: `${line * 25}%`,
                    }}
                  />
                ))}
              </View>

              {/* Chart Line */}
              <View className="absolute inset-0 flex-row items-end justify-between px-2">
                {chartData.map((value, index) => (
                  <View key={index} className="items-center">
                    <View
                      className="w-2 h-2 rounded-full mb-1"
                      style={{
                        backgroundColor: colors.primary,
                        marginBottom: `${value}%`,
                      }}
                    />
                    {index === 2 && (
                      <View
                        className="absolute -top-8 px-2 py-1 rounded"
                        style={{ backgroundColor: colors.primary }}
                      >
                        <Text
                          className="text-xs font-bold"
                          style={{ color: colors.background }}
                        >
                          {value}
                        </Text>
                      </View>
                    )}
                  </View>
                ))}
              </View>
            </View>

            {/* X-Axis Labels */}
            <View className="flex-row justify-between mt-2 px-2">
              {weekDays.map((day, index) => (
                <Text
                  key={index}
                  className="text-xs"
                  style={{ color: colors.textSecondary }}
                >
                  {day}
                </Text>
              ))}
            </View>
          </View>
        </View>

        {/* Bottom spacing */}
        <View className="h-8" />
      </ScrollView>
    </SafeAreaView>
  );
}
