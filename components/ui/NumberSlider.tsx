import {
  ScrollView,
  View,
  Text,
  Dimensions,
  TouchableOpacity,
  Modal,
} from "react-native";
import { ChevronLeft, ChevronRight } from "lucide-react-native";
import React, { useState, useRef, useEffect } from "react";
import { useTheme } from "@/contexts/ThemeContext";

interface NumberSliderProps {
  onDateChange?: (date: { day: number; month: number; year: number }) => void;
}

export default function NumberSlider({ onDateChange }: NumberSliderProps) {
  const { colors } = useTheme();
  const scrollViewRef = useRef<ScrollView>(null);
  const monthScrollRef = useRef<ScrollView>(null);
  const yearScrollRef = useRef<ScrollView>(null);
  const screenWidth = Dimensions.get("window").width;
  const itemWidth = 80; // Fixed width for consistent snapping
  const today = new Date();
  const [selectedDay, setSelectedDay] = useState(today.getDate());
  const [selectedMonth, setSelectedMonth] = useState(today.getMonth());
  const [selectedYear, setSelectedYear] = useState(today.getFullYear());
  const [showMonthYearPicker, setShowMonthYearPicker] = useState(false);
  const [tempMonth, setTempMonth] = useState(today.getMonth());
  const [tempYear, setTempYear] = useState(today.getFullYear());

  const monthNames = [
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

  // Get current month and year
  const getCurrentMonthYear = () => {
    return `${monthNames[selectedMonth]} ${selectedYear}`;
  };

  // Generate days for the current month
  const getDaysInMonth = (month: number, year: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const generateDaysForMonth = () => {
    const daysInMonth = getDaysInMonth(selectedMonth, selectedYear);
    return Array.from({ length: daysInMonth }, (_, i) => {
      const day = i + 1;
      const date = new Date(selectedYear, selectedMonth, day);
      const weekdayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
      const weekday = weekdayNames[date.getDay()];
      return { day, weekday };
    });
  };

  const days = generateDaysForMonth();
  const currentDayIndex = days.findIndex(
    (dayObj) => dayObj.day === selectedDay,
  );

  // Auto-scroll to selected day when month/year changes
  useEffect(() => {
    if (currentDayIndex !== -1) {
      setTimeout(() => {
        const scrollX = currentDayIndex * itemWidth;
        scrollViewRef.current?.scrollTo({
          x: scrollX,
          animated: true,
        });
      }, 100);
    }
  }, [selectedMonth, selectedYear, currentDayIndex]);

  // Initialize with today's date callback
  useEffect(() => {
    onDateChange?.({
      day: selectedDay,
      month: selectedMonth + 1,
      year: selectedYear,
    });
  }, []);

  const handleMomentumScrollEnd = (event: any) => {
    const scrollX = event.nativeEvent.contentOffset.x;
    const newIndex = Math.round(scrollX / itemWidth);
    const dayObj = days[newIndex];
    if (dayObj) {
      setSelectedDay(dayObj.day);
      onDateChange?.({
        day: dayObj.day,
        month: selectedMonth + 1, // Convert to 1-based month
        year: selectedYear,
      });
    }
  };

  const scrollToDay = (day: number) => {
    const dayIndex = days.findIndex((dayObj) => dayObj.day === day);
    if (dayIndex !== -1) {
      const scrollX = dayIndex * itemWidth;
      scrollViewRef.current?.scrollTo({
        x: scrollX,
        animated: true,
      });
      setSelectedDay(day);
      onDateChange?.({
        day: day,
        month: selectedMonth + 1,
        year: selectedYear,
      });
    }
  };

  const handlePrevious = () => {
    if (selectedDay > 1) {
      scrollToDay(selectedDay - 1);
    } else {
      // Go to previous month's last day
      const prevMonth = selectedMonth === 0 ? 11 : selectedMonth - 1;
      const prevYear = selectedMonth === 0 ? selectedYear - 1 : selectedYear;
      const lastDayOfPrevMonth = getDaysInMonth(prevMonth, prevYear);

      setSelectedMonth(prevMonth);
      setSelectedYear(prevYear);
      setSelectedDay(lastDayOfPrevMonth);

      onDateChange?.({
        day: lastDayOfPrevMonth,
        month: prevMonth + 1,
        year: prevYear,
      });
    }
  };

  const handleNext = () => {
    const daysInCurrentMonth = getDaysInMonth(selectedMonth, selectedYear);
    if (selectedDay < daysInCurrentMonth) {
      scrollToDay(selectedDay + 1);
    } else {
      // Go to next month's first day
      const nextMonth = selectedMonth === 11 ? 0 : selectedMonth + 1;
      const nextYear = selectedMonth === 11 ? selectedYear + 1 : selectedYear;

      setSelectedMonth(nextMonth);
      setSelectedYear(nextYear);
      setSelectedDay(1);

      onDateChange?.({
        day: 1,
        month: nextMonth + 1,
        year: nextYear,
      });
    }
  };

  const handleMonthYearPress = () => {
    setTempMonth(selectedMonth);
    setTempYear(selectedYear);
    setShowMonthYearPicker(true);

    // Scroll to current selections after modal opens
    setTimeout(() => {
      monthScrollRef.current?.scrollTo({
        y: selectedMonth * 40,
        animated: false,
      });
      const yearIndex = generateYears().findIndex(
        (year) => year === selectedYear,
      );
      if (yearIndex !== -1) {
        yearScrollRef.current?.scrollTo({
          y: yearIndex * 40,
          animated: false,
        });
      }
    }, 100);
  };

  const handleMonthYearConfirm = () => {
    const newDaysInMonth = getDaysInMonth(tempMonth, tempYear);
    const newDay = Math.min(selectedDay, newDaysInMonth); // Adjust day if it doesn't exist in new month

    setSelectedMonth(tempMonth);
    setSelectedYear(tempYear);
    setSelectedDay(newDay);
    setShowMonthYearPicker(false);

    onDateChange?.({
      day: newDay,
      month: tempMonth + 1,
      year: tempYear,
    });
  };

  const handleMonthYearCancel = () => {
    setTempMonth(selectedMonth);
    setTempYear(selectedYear);
    setShowMonthYearPicker(false);
  };

  const generateYears = () => {
    const currentYear = new Date().getFullYear();
    const years = [];
    for (let i = currentYear - 10; i <= currentYear + 10; i++) {
      years.push(i);
    }
    return years;
  };

  return (
    <View className="mb-6" style={{ backgroundColor: colors.background }}>
      <View className="flex-row items-center justify-between px-4 mb-4">
        <TouchableOpacity
          onPress={handlePrevious}
          className="w-8 h-8 rounded-full items-center justify-center"
          style={{ backgroundColor: colors.cardBackground }}
        >
          <ChevronLeft size={16} color={colors.text} />
        </TouchableOpacity>
        <TouchableOpacity onPress={handleMonthYearPress}>
          <Text className="text-lg font-bold" style={{ color: colors.text }}>
            {getCurrentMonthYear()}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={handleNext}
          className="w-8 h-8 rounded-full items-center justify-center"
          style={{ backgroundColor: colors.cardBackground }}
        >
          <ChevronRight size={16} color={colors.text} />
        </TouchableOpacity>
      </View>
      <ScrollView
        ref={scrollViewRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToInterval={itemWidth}
        snapToAlignment="start"
        decelerationRate="fast"
        onMomentumScrollEnd={handleMomentumScrollEnd}
        contentContainerStyle={{
          paddingHorizontal: (screenWidth - itemWidth) / 2,
        }}
      >
        {days.map((dayObj, index) => {
          const isActive = dayObj.day === selectedDay;
          const isToday =
            dayObj.day === today.getDate() &&
            selectedMonth === today.getMonth() &&
            selectedYear === today.getFullYear();

          return (
            <TouchableOpacity
              key={dayObj.day}
              className="items-center justify-center"
              style={{ width: itemWidth, height: 80 }}
              onPress={() => scrollToDay(dayObj.day)}
            >
              <View
                className="w-12 h-12 rounded-full items-center justify-center"
                style={{
                  backgroundColor: isActive
                    ? colors.primary
                    : colors.cardBackground,
                  borderWidth: isToday && !isActive ? 2 : 0,
                  borderColor: colors.primary,
                }}
              >
                <Text
                  className="text-lg font-bold"
                  style={{
                    color: isActive
                      ? colors.background
                      : isToday
                        ? colors.primary
                        : colors.text,
                  }}
                >
                  {dayObj.day}
                </Text>
              </View>
              <Text
                className="text-xs mt-1"
                style={{
                  color: isActive
                    ? colors.text
                    : isToday
                      ? colors.primary
                      : colors.textSecondary,
                }}
              >
                {dayObj.weekday}
              </Text>
              {isToday && !isActive && (
                <View
                  className="w-1 h-1 rounded-full mt-0.5"
                  style={{ backgroundColor: colors.primary }}
                />
              )}
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* iPhone-style Date Picker Modal */}
      <Modal
        visible={showMonthYearPicker}
        transparent={true}
        animationType="slide"
        onRequestClose={handleMonthYearCancel}
      >
        <View
          className="flex-1 justify-end"
          style={{ backgroundColor: colors.overlay }}
        >
          <View
            className="rounded-t-3xl"
            style={{
              backgroundColor: colors.cardBackground,
              height: 350,
            }}
          >
            {/* Header */}
            <View
              className="flex-row justify-between items-center px-4 py-4 border-b"
              style={{ borderBottomColor: colors.border }}
            >
              <TouchableOpacity onPress={handleMonthYearCancel}>
                <Text className="text-base" style={{ color: colors.primary }}>
                  Cancel
                </Text>
              </TouchableOpacity>
              <Text
                className="text-base font-semibold"
                style={{ color: colors.text }}
              >
                Select Date
              </Text>
              <TouchableOpacity onPress={handleMonthYearConfirm}>
                <Text
                  className="text-base font-semibold"
                  style={{ color: colors.primary }}
                >
                  Done
                </Text>
              </TouchableOpacity>
            </View>

            {/* Wheel Pickers Container */}
            <View className="flex-1 flex-row relative">
              {/* Selection Indicator - spans both columns */}
              <View
                className="absolute left-0 right-0 h-10 z-10 pointer-events-none"
                style={{
                  top: 120,
                  backgroundColor: colors.background,
                  opacity: 0.1,
                }}
              />
              <View
                className="absolute left-0 right-0 h-px z-10 pointer-events-none"
                style={{
                  top: 120,
                  backgroundColor: colors.border,
                }}
              />
              <View
                className="absolute left-0 right-0 h-px z-10 pointer-events-none"
                style={{
                  top: 160,
                  backgroundColor: colors.border,
                }}
              />

              {/* Month Wheel */}
              <View className="flex-1">
                <ScrollView
                  ref={monthScrollRef}
                  showsVerticalScrollIndicator={false}
                  snapToInterval={40}
                  snapToAlignment="center"
                  decelerationRate="fast"
                  contentContainerStyle={{
                    paddingVertical: 120,
                  }}
                  onMomentumScrollEnd={(event) => {
                    const y = event.nativeEvent.contentOffset.y;
                    const index = Math.round(y / 40);
                    setTempMonth(Math.max(0, Math.min(11, index)));
                  }}
                  onScrollEndDrag={(event) => {
                    const y = event.nativeEvent.contentOffset.y;
                    const index = Math.round(y / 40);
                    setTempMonth(Math.max(0, Math.min(11, index)));
                  }}
                  scrollEventThrottle={16}
                >
                  {monthNames.map((month, index) => {
                    const distance = Math.abs(tempMonth - index);
                    const opacity =
                      distance === 0 ? 1 : distance === 1 ? 0.6 : 0.3;
                    const fontSize = distance === 0 ? 20 : 18;
                    const isSelected = tempMonth === index;

                    return (
                      <TouchableOpacity
                        key={month}
                        className="h-10 justify-center items-center"
                        onPress={() => {
                          setTempMonth(index);
                          monthScrollRef.current?.scrollTo({
                            y: index * 40,
                            animated: true,
                          });
                        }}
                      >
                        <Text
                          style={{
                            color: isSelected ? colors.primary : colors.text,
                            opacity,
                            fontSize,
                            fontWeight: distance === 0 ? "600" : "400",
                          }}
                        >
                          {month}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </ScrollView>
              </View>

              {/* Separator */}
              <View
                className="w-px"
                style={{ backgroundColor: colors.border }}
              />

              {/* Year Wheel */}
              <View className="flex-1">
                <ScrollView
                  ref={yearScrollRef}
                  showsVerticalScrollIndicator={false}
                  snapToInterval={40}
                  snapToAlignment="center"
                  decelerationRate="fast"
                  contentContainerStyle={{
                    paddingVertical: 120,
                  }}
                  onMomentumScrollEnd={(event) => {
                    const y = event.nativeEvent.contentOffset.y;
                    const index = Math.round(y / 40);
                    const years = generateYears();
                    setTempYear(
                      years[Math.max(0, Math.min(years.length - 1, index))],
                    );
                  }}
                  onScrollEndDrag={(event) => {
                    const y = event.nativeEvent.contentOffset.y;
                    const index = Math.round(y / 40);
                    const years = generateYears();
                    setTempYear(
                      years[Math.max(0, Math.min(years.length - 1, index))],
                    );
                  }}
                  scrollEventThrottle={16}
                >
                  {generateYears().map((year, index) => {
                    const yearIndex = generateYears().findIndex(
                      (y) => y === tempYear,
                    );
                    const distance = Math.abs(yearIndex - index);
                    const opacity =
                      distance === 0 ? 1 : distance === 1 ? 0.6 : 0.3;
                    const fontSize = distance === 0 ? 20 : 18;
                    const isSelected = tempYear === year;

                    return (
                      <TouchableOpacity
                        key={year}
                        className="h-10 justify-center items-center"
                        onPress={() => {
                          setTempYear(year);
                          const yearIndex = generateYears().findIndex(
                            (y) => y === year,
                          );
                          if (yearIndex !== -1) {
                            yearScrollRef.current?.scrollTo({
                              y: yearIndex * 40,
                              animated: true,
                            });
                          }
                        }}
                      >
                        <Text
                          style={{
                            color: isSelected ? colors.primary : colors.text,
                            opacity,
                            fontSize,
                            fontWeight: distance === 0 ? "600" : "400",
                          }}
                        >
                          {year}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </ScrollView>
              </View>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}
