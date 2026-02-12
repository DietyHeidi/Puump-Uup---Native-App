import React, { useState } from "react";
import { View, Text, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { User, Heart, Home, MapPin, Zap } from "lucide-react-native";
import { useRouter } from "expo-router";
import { useTheme } from "@/contexts/ThemeContext";
import { BottomNavigation } from "@/components/ui";
import Header from "@/components/ui/Header";
import CalendarView from "@/components/ui/CalendarView";

export default function Journey() {
  const router = useRouter();
  const { colors, theme } = useTheme();
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);

  const handleDateSelect = (date: Date | undefined) => {
    setSelectedDate(date);
    if (date) {
      console.log("Selected date:", date.toDateString());
    }
  };

  return (
    <SafeAreaView
      className="flex-1"
      style={{ backgroundColor: colors.background }}
    >
      <StatusBar style={theme === "dark" ? "light" : "dark"} />

      <Header
        title="Your Journey"
        onBackPress={() => router.back()}
        showBackButton={true}
      />

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Description */}
        <View className="px-4 pb-6">
          <Text className="text-base" style={{ color: colors.textSecondary }}>
            Track your daily progress and achievements
          </Text>
        </View>

        {/* Calendar */}
        <View className="mx-4 mb-6 rounded-2xl overflow-hidden">
          <CalendarView
            onDateSelect={handleDateSelect}
            selectedDate={selectedDate}
          />
        </View>

        {/* Selected Date Info */}
        {selectedDate && (
          <View
            className="mx-4 mb-6 p-4 rounded-2xl"
            style={{ backgroundColor: colors.cardBackground }}
          >
            <Text
              className="text-lg font-semibold mb-2"
              style={{ color: colors.text }}
            >
              {selectedDate.toDateString()}
            </Text>
            <Text className="text-sm" style={{ color: colors.textSecondary }}>
              View detailed progress for this day
            </Text>
          </View>
        )}

        {/* Bottom spacing for navigation */}
        <View className="h-20" />
      </ScrollView>

      {/* Bottom Navigation */}
      <BottomNavigation
        activeTab="journey"
        items={[
          { id: "home", icon: Home, onPress: () => router.push("/dashboard") },
          { id: "heart", icon: Heart, onPress: () => router.push("/tracking") },
          { id: "journey", icon: MapPin },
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
