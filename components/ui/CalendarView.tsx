import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Dimensions,
} from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import { ChevronLeft, ChevronRight } from "lucide-react-native";
import { useTheme } from "@/contexts/ThemeContext";
import CircleChart from "./CircleChart";

interface CalendarViewProps {
  onDateSelect?: (date: Date | undefined) => void;
  selectedDate?: Date;
  goalData?: { [key: string]: number }; // date string -> goal percentage
  actualData?: { [key: string]: number }; // date string -> actual progress percentage
}

const DAYS = ["M", "T", "W", "T", "F", "S", "S"];
const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

// Generate sample data for specific days only (not every day)
const generateSampleData = (year: number, month: number) => {
  const goalData: { [key: string]: number } = {};
  const actualData: { [key: string]: number } = {};

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const today = new Date();
  const currentMonth = today.getMonth();
  const currentYear = today.getFullYear();

  // Only generate data for some days, not all days
  const sampleDays = [1, 3, 5, 8, 12, 15, 18, 22, 25, 28]; // Sample workout days

  for (const day of sampleDays) {
    if (day <= daysInMonth) {
      const dateKey = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

      // Only add data for current month or past dates
      const dateToCheck = new Date(year, month, day);
      if (
        dateToCheck <= today ||
        (year === currentYear && month === currentMonth)
      ) {
        goalData[dateKey] = 100; // Full circle goal
        actualData[dateKey] = Math.floor(Math.random() * 40) + 60; // Random progress 60-100%
      }
    }
  }

  return { goalData, actualData };
};

export default function CalendarView({
  onDateSelect,
  selectedDate,
  goalData,
  actualData,
}: CalendarViewProps) {
  const { colors } = useTheme();
  const [currentDate, setCurrentDate] = useState(new Date());
  const { width } = Dimensions.get("window");

  // Clear selected date when month changes
  useEffect(() => {
    if (selectedDate) {
      const selectedMonth = selectedDate.getMonth();
      const selectedYear = selectedDate.getFullYear();
      const currentMonth = currentDate.getMonth();
      const currentYear = currentDate.getFullYear();

      if (selectedMonth !== currentMonth || selectedYear !== currentYear) {
        onDateSelect?.(undefined);
      }
    }
  }, [currentDate, selectedDate, onDateSelect]);

  const today = new Date();
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  // Use provided data or generate minimal sample data
  const sampleData =
    !goalData && !actualData
      ? generateSampleData(year, month)
      : { goalData: {}, actualData: {} };
  const finalGoalData = goalData || sampleData.goalData;
  const finalActualData = actualData || sampleData.actualData;

  // Get first day of month and number of days
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const daysInMonth = lastDay.getDate();
  const startingDayOfWeek = (firstDay.getDay() + 6) % 7; // Convert Sunday=0 to Monday=0

  // Generate calendar grid
  const calendarDays = [];

  // Add empty cells for days before month starts
  for (let i = 0; i < startingDayOfWeek; i++) {
    calendarDays.push(null);
  }

  // Add days of the month
  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push(day);
  }

  const navigateMonth = (direction: "prev" | "next") => {
    const newDate = new Date(currentDate);
    if (direction === "prev") {
      newDate.setMonth(month - 1);
    } else {
      newDate.setMonth(month + 1);
    }
    setCurrentDate(newDate);
  };

  const handleDatePress = (day: number) => {
    const date = new Date(year, month, day);
    onDateSelect?.(date);
  };

  const isToday = (day: number) => {
    return (
      today.getDate() === day &&
      today.getMonth() === month &&
      today.getFullYear() === year
    );
  };

  const isSelected = (day: number) => {
    if (!selectedDate) return false;
    return (
      selectedDate.getDate() === day &&
      selectedDate.getMonth() === month &&
      selectedDate.getFullYear() === year
    );
  };

  const getGoalForDate = (day: number) => {
    const dateKey = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    return finalGoalData[dateKey] || 0;
  };

  const getActualForDate = (day: number) => {
    const dateKey = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    return finalActualData[dateKey] || 0;
  };

  const cellSize = Math.floor((width - 32) / 7); // Account for padding
  const gridWidth = cellSize * 7;

  // Swipe gesture handler
  const panGesture = Gesture.Pan()
    .minDistance(20)
    .onEnd((event) => {
      const { translationX, velocityX } = event;

      // Determine swipe direction based on translation and velocity
      if (Math.abs(translationX) > 30 || Math.abs(velocityX) > 300) {
        if (translationX > 0 || velocityX > 0) {
          // Swipe right - go to previous month
          navigateMonth("prev");
        } else {
          // Swipe left - go to next month
          navigateMonth("next");
        }
      }
    })
    .runOnJS(true);

  return (
    <View
      className="bg-white flex-1"
      style={{ backgroundColor: colors.background }}
    >
      {/* Month Header */}
      <View className="flex-row items-center justify-between px-4 py-4">
        <TouchableOpacity onPress={() => navigateMonth("prev")} className="p-2">
          <ChevronLeft size={24} color={colors.text} />
        </TouchableOpacity>

        <Text className="text-xl font-semibold" style={{ color: colors.text }}>
          {MONTHS[month]} {year}
        </Text>

        <TouchableOpacity onPress={() => navigateMonth("next")} className="p-2">
          <ChevronRight size={24} color={colors.text} />
        </TouchableOpacity>
      </View>

      {/* Calendar Container */}
      <View className="px-4 flex-1 justify-center">
        <GestureDetector gesture={panGesture}>
          <View
            style={{
              width: gridWidth,
              alignSelf: "center",
              minHeight: 300,
            }}
          >
            {/* Days of Week Header - CSS Grid */}
            <View
              style={{
                display: "flex",
                flexDirection: "row",
                width: "100%",
                marginBottom: 8,
              }}
            >
              {DAYS.map((day, index) => (
                <View
                  key={index}
                  style={{
                    width: cellSize,
                    height: 40,
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <Text
                    className="text-sm font-medium"
                    style={{ color: colors.textSecondary }}
                  >
                    {day}
                  </Text>
                </View>
              ))}
            </View>

            {/* Calendar Grid */}
            <View
              style={{
                display: "flex",
                flexDirection: "row",
                flexWrap: "wrap",
                width: "100%",
              }}
            >
              {calendarDays.map((day, index) => {
                if (day === null) {
                  return (
                    <View
                      key={index}
                      style={{
                        width: cellSize,
                        height: cellSize,
                        marginBottom: 20,
                      }}
                    />
                  );
                }

                const goalValue = getGoalForDate(day);
                const actualValue = getActualForDate(day);
                const todayDate = isToday(day);
                const selectedDay = isSelected(day);
                const hasData = goalValue > 0 || actualValue > 0;

                return (
                  <TouchableOpacity
                    key={index}
                    onPress={() => handleDatePress(day)}
                    style={{
                      width: cellSize,
                      height: cellSize,
                      justifyContent: "center",
                      alignItems: "center",
                      backgroundColor: selectedDay
                        ? colors.primary + "10"
                        : "transparent",
                      borderRadius: 8,
                      marginBottom: 20,
                    }}
                  >
                    <View style={{ alignItems: "center" }}>
                      <CircleChart
                        size={36}
                        goal={hasData ? goalValue : 100}
                        actual={actualValue}
                      />
                      <Text
                        className="text-xs font-medium mt-1"
                        style={{
                          color: selectedDay ? colors.primary : colors.text,
                        }}
                      >
                        {day}
                      </Text>
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        </GestureDetector>
      </View>
    </View>
  );
}
