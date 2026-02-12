import { ScrollView, View, Text, Dimensions } from "react-native";
import React, { useRef, useEffect, useState, useMemo } from "react";

interface DateItem {
  day: number;
  month: number;
  year: number;
  label: string;
  isToday?: boolean;
  isSelected?: boolean;
}

interface DatePickerProps {
  selectedDate?: Date;
  onDateChange?: (date: DateItem) => void;
  monthsToShow?: number;
}

// Helper function to generate dates
const generateDates = (monthsToShow: number = 6): DateItem[] => {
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

      dates.push({
        day,
        month: month + 1,
        year,
        label: `${day} ${monthNames[month]}`,
        isToday,
        isSelected: false,
      });
    }
  }

  return dates;
};

export default function DatePicker({
  selectedDate,
  onDateChange,
  monthsToShow = 6,
}: DatePickerProps) {
  const scrollViewRef = useRef<ScrollView>(null);
  const screenWidth = Dimensions.get("window").width;
  const itemWidth = 80;
  const [selectedIndex, setSelectedIndex] = useState<number>(0);

  // Generate dates efficiently
  const dates = useMemo(() => generateDates(monthsToShow), [monthsToShow]);

  // Find today's index
  const todayIndex = useMemo(() => {
    return dates.findIndex((date) => date.isToday);
  }, [dates]);

  // Handle scroll and calculate center item
  const handleScroll = (event: any) => {
    const scrollX = event.nativeEvent.contentOffset.x;
    const centerX = scrollX + screenWidth / 2;
    const index =
      Math.round(centerX / itemWidth) - Math.round(screenWidth / 2 / itemWidth);

    const clampedIndex = Math.max(0, Math.min(dates.length - 1, index));

    if (clampedIndex !== selectedIndex) {
      setSelectedIndex(clampedIndex);
      onDateChange?.(dates[clampedIndex]);
    }
  };

  // Initialize with today's date
  useEffect(() => {
    if (todayIndex !== -1) {
      setSelectedIndex(todayIndex);
      onDateChange?.(dates[todayIndex]);

      // Scroll to today's date after a short delay
      setTimeout(() => {
        const scrollToX = todayIndex * itemWidth;
        scrollViewRef.current?.scrollTo({
          x: scrollToX,
          animated: true,
        });
      }, 100);
    }
  }, [todayIndex, dates, onDateChange]);

  return (
    <View className="relative mb-4 bg-[#0D0D0D] h-16">
      {/* Fixed center indicator pill */}
      <View
        className="absolute top-1/2 left-1/2 w-20 h-10 bg-[#bbfd07] rounded-full z-10 pointer-events-none"
        style={{
          transform: [{ translateX: -40 }, { translateY: -20 }],
        }}
      />

      <ScrollView
        ref={scrollViewRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: screenWidth / 2 - itemWidth / 2,
        }}
        snapToInterval={itemWidth}
        snapToAlignment="start"
        decelerationRate="fast"
        onScroll={handleScroll}
        scrollEventThrottle={16}
        onMomentumScrollEnd={handleScroll}
      >
        {dates.map((date, index) => {
          const isSelected = index === selectedIndex;

          return (
            <View
              key={`${date.year}-${date.month}-${date.day}`}
              className="items-center justify-center"
              style={{ width: itemWidth, height: 64 }}
            >
              <Text
                className={`text-sm font-medium text-center ${
                  isSelected ? "text-black" : "text-[#AAAAAA]"
                }`}
              >
                {date.label}
              </Text>
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
}
