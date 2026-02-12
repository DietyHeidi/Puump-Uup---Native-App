import {
  ScrollView,
  View,
  Text,
  Dimensions,
  TouchableOpacity,
} from "react-native";
import {
  Calendar,
  Flame,
  Scale,
  Activity,
  Heart,
  TrendingUp,
} from "lucide-react-native";
import React, { useState, useMemo } from "react";
import MetricCard from "./MetricCard";
import MiniBarChart from "./MiniBarChart";
import HeartRateLine from "./HeartRateLine";
import { useTheme } from "@/contexts/ThemeContext";

interface DateItem {
  day: number;
  month: number;
  year: number;
  label: string;
  isToday?: boolean;
  data?: DateData;
}

interface DateData {
  calories: number;
  weight: number;
  bloodPressure: number;
  heartRate: number;
  workouts: WorkoutData[];
  steps: number;
  waterIntake: number;
}

interface WorkoutData {
  id: string;
  name: string;
  duration: string;
  type: string;
  completed: boolean;
}

interface DateDataPickerProps {
  monthsToShow?: number;
}

// Mock data generator for demonstration
const generateMockData = (date: DateItem): DateData => {
  const seed = date.day + date.month * 31 + date.year;
  const random = (min: number, max: number) =>
    Math.floor((((seed * 9301 + 49297) % 233280) / 233280) * (max - min) + min);

  return {
    calories: random(1800, 2500),
    weight: random(65, 85) + Math.random(),
    bloodPressure: random(110, 140),
    heartRate: random(65, 85),
    steps: random(5000, 15000),
    waterIntake: random(6, 12),
    workouts: [
      {
        id: "1",
        name: "Morning Run",
        duration: "30 min",
        type: "Cardio",
        completed: random(0, 2) > 0,
      },
      {
        id: "2",
        name: "Strength Training",
        duration: "45 min",
        type: "Strength",
        completed: random(0, 2) > 0,
      },
      {
        id: "3",
        name: "Yoga Session",
        duration: "20 min",
        type: "Flexibility",
        completed: random(0, 3) > 1,
      },
    ],
  };
};

// Helper function to generate dates
const generateDates = (monthsToShow: number = 3): DateItem[] => {
  const dates: DateItem[] = [];
  const today = new Date();
  const currentMonth = today.getMonth();
  const currentYear = today.getFullYear();

  // Generate dates for the specified number of months (past and future)
  const startMonth = currentMonth - Math.floor(monthsToShow / 2);
  const endMonth = currentMonth + Math.ceil(monthsToShow / 2);

  for (let monthOffset = startMonth; monthOffset <= endMonth; monthOffset++) {
    const targetDate = new Date(currentYear, monthOffset, 1);
    const year = targetDate.getFullYear();
    const month = targetDate.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      const isToday =
        date.getDate() === today.getDate() &&
        date.getMonth() === today.getMonth() &&
        date.getFullYear() === today.getFullYear();

      const monthNames = [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec",
      ];

      const dateItem: DateItem = {
        day,
        month: month + 1,
        year,
        label: `${day} ${monthNames[month]}`,
        isToday,
      };

      // Generate mock data for each date
      dateItem.data = generateMockData(dateItem);
      dates.push(dateItem);
    }
  }

  return dates;
};

export default function DateDataPicker({
  monthsToShow = 3,
}: DateDataPickerProps) {
  const screenWidth = Dimensions.get("window").width;
  const itemWidth = 80;

  // Generate dates with mock data
  const dates = useMemo(() => generateDates(monthsToShow), [monthsToShow]);

  // Find today's index and set as initial selection
  const todayIndex = useMemo(() => {
    return dates.findIndex((date) => date.isToday);
  }, [dates]);

  const [selectedIndex, setSelectedIndex] = useState<number>(
    todayIndex !== -1 ? todayIndex : 0,
  );
  const selectedDate = dates[selectedIndex];
  const selectedData = selectedDate?.data;

  const handleDatePress = (index: number) => {
    setSelectedIndex(index);
  };

  const { colors } = useTheme();

  return (
    <View style={{ backgroundColor: colors.background }}>
      {/* Date Picker */}
      <View className="mb-6">
        <Text
          className="text-lg font-bold px-4 mb-4"
          style={{ color: colors.text }}
        >
          Select Date
        </Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{
            paddingHorizontal: 16,
          }}
        >
          {dates.map((date, index) => {
            const isSelected = index === selectedIndex;
            const isToday = date.isToday;

            return (
              <TouchableOpacity
                key={`${date.year}-${date.month}-${date.day}`}
                className="items-center justify-center mx-1 px-3 py-2 rounded-xl"
                style={{
                  minWidth: itemWidth - 8,
                  backgroundColor: isSelected
                    ? colors.primary
                    : colors.cardBackground,
                  borderWidth: isToday && !isSelected ? 1 : 0,
                  borderColor: colors.primary,
                }}
                onPress={() => handleDatePress(index)}
              >
                <Text
                  className="text-sm font-medium text-center"
                  style={{
                    color: isSelected
                      ? colors.background
                      : isToday
                        ? colors.primary
                        : colors.textSecondary,
                  }}
                >
                  {date.label}
                </Text>
                {isToday && !isSelected && (
                  <View
                    className="w-1 h-1 rounded-full mt-1"
                    style={{ backgroundColor: colors.primary }}
                  />
                )}
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Selected Date Data */}
      {selectedData && (
        <View className="px-4">
          {/* Date Header */}
          <View className="mb-6">
            <Text className="text-xl font-bold" style={{ color: colors.text }}>
              {selectedDate.isToday ? "Today" : selectedDate.label}
            </Text>
            <Text className="text-sm" style={{ color: colors.textSecondary }}>
              {selectedDate.day}/{selectedDate.month}/{selectedDate.year}
            </Text>
          </View>

          {/* Health Metrics */}
          <View className="mb-6">
            <Text
              className="text-lg font-bold mb-4"
              style={{ color: colors.text }}
            >
              Health Metrics
            </Text>
            <View className="flex-row flex-wrap justify-between">
              <MetricCard
                title="Calories"
                value={selectedData.calories.toString()}
                unit="kcal"
                icon={Flame}
                width="w-[48%]"
              />
              <MetricCard
                title="Weight"
                value={selectedData.weight.toFixed(1)}
                unit="kg"
                icon={Scale}
                width="w-[48%]"
              />
              <MetricCard
                title="Blood Pressure"
                value={selectedData.bloodPressure.toString()}
                unit="mmHg"
                icon={Activity}
                width="w-[48%]"
              >
                <MiniBarChart />
              </MetricCard>
              <MetricCard
                title="Heart Rate"
                value={selectedData.heartRate.toString()}
                unit="bpm"
                icon={Heart}
                width="w-[48%]"
              >
                <HeartRateLine />
              </MetricCard>
            </View>
          </View>

          {/* Activity Summary */}
          <View className="mb-6">
            <Text
              className="text-lg font-bold mb-4"
              style={{ color: colors.text }}
            >
              Activity Summary
            </Text>
            <View className="flex-row justify-between mb-4">
              <View
                className="rounded-xl p-4 flex-1 mr-2"
                style={{ backgroundColor: colors.cardBackground }}
              >
                <Text
                  className="text-2xl font-bold"
                  style={{ color: colors.primary }}
                >
                  {selectedData.steps.toLocaleString()}
                </Text>
                <Text
                  className="text-sm"
                  style={{ color: colors.textSecondary }}
                >
                  Steps
                </Text>
              </View>
              <View
                className="rounded-xl p-4 flex-1 ml-2"
                style={{ backgroundColor: colors.cardBackground }}
              >
                <Text
                  className="text-2xl font-bold"
                  style={{ color: colors.primary }}
                >
                  {selectedData.waterIntake}
                </Text>
                <Text
                  className="text-sm"
                  style={{ color: colors.textSecondary }}
                >
                  Glasses of Water
                </Text>
              </View>
            </View>
          </View>

          {/* Workouts */}
          <View className="mb-6">
            <Text
              className="text-lg font-bold mb-4"
              style={{ color: colors.text }}
            >
              Workouts
            </Text>
            {selectedData.workouts.map((workout, index) => (
              <View
                key={workout.id}
                className="rounded-xl p-4 mb-3 flex-row items-center justify-between"
                style={{ backgroundColor: colors.cardBackground }}
              >
                <View className="flex-1">
                  <Text
                    className="text-base font-semibold"
                    style={{ color: colors.text }}
                  >
                    {workout.name}
                  </Text>
                  <Text
                    className="text-sm"
                    style={{ color: colors.textSecondary }}
                  >
                    {workout.type} • {workout.duration}
                  </Text>
                </View>
                <View className="flex-row items-center">
                  <View
                    className="w-3 h-3 rounded-full mr-3"
                    style={{
                      backgroundColor: workout.completed
                        ? colors.primary
                        : colors.textSecondary,
                    }}
                  />
                  <Text
                    className="text-sm font-medium"
                    style={{
                      color: workout.completed
                        ? colors.primary
                        : colors.textSecondary,
                    }}
                  >
                    {workout.completed ? "Completed" : "Pending"}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        </View>
      )}
    </View>
  );
}
