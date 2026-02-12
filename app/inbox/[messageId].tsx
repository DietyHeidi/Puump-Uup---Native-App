import { View, Text, ScrollView, TouchableOpacity, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import {
  ArrowLeft,
  Star,
  Bell,
  Trophy,
  Calendar,
  Users,
  Settings,
  Check,
  Share,
} from "lucide-react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { useTheme } from "@/contexts/ThemeContext";
import React, { useState, useEffect } from "react";
import { Stack } from "expo-router";

interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  isRead: boolean;
  isStarred: boolean;
  type: "workout" | "achievement" | "reminder" | "social" | "system";
  avatar?: string;
}

const mockNotifications: NotificationItem[] = [
  {
    id: "1",
    title: "Workout Complete! 🎉",
    message:
      "Great job on completing your 45-minute HIIT session. You burned 420 calories! This was an intense workout that really pushed your limits. Your heart rate peaked at 165 BPM and you maintained an average of 142 BPM throughout the session. Keep up the excellent work and remember to stay hydrated!",
    time: "2m ago",
    isRead: false,
    isStarred: true,
    type: "workout",
    avatar:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=100&h=100&fit=crop&crop=center",
  },
  {
    id: "2",
    title: "New Achievement Unlocked",
    message:
      "You've completed 7 days in a row! Keep up the momentum. This is a significant milestone in your fitness journey. Consistency is key to achieving your goals, and you're proving that you have what it takes. Your dedication is inspiring!",
    time: "1h ago",
    isRead: false,
    isStarred: false,
    type: "achievement",
  },
  {
    id: "3",
    title: "Workout Reminder",
    message:
      "Time for your evening yoga session. Don't forget to stretch! Your body needs this recovery time after today's intense training. Focus on deep breathing and gentle movements to help your muscles recover and prepare for tomorrow's workout.",
    time: "3h ago",
    isRead: true,
    isStarred: false,
    type: "reminder",
  },
  {
    id: "4",
    title: "Friend Challenge",
    message:
      "Sarah challenged you to a 30-day fitness challenge. Accept now! This challenge includes daily workouts, nutrition tracking, and weekly check-ins. It's a great way to stay motivated and accountable while having fun with friends.",
    time: "5h ago",
    isRead: true,
    isStarred: true,
    type: "social",
    avatar:
      "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=facearea&facepad=2",
  },
  {
    id: "5",
    title: "Weekly Report Ready",
    message:
      "Your weekly fitness report is ready. Check your progress! This week you completed 5 workouts, burned 2,100 calories, and improved your average workout duration by 12%. Your consistency is paying off!",
    time: "1d ago",
    isRead: true,
    isStarred: false,
    type: "system",
  },
];

export default function MessageDetail() {
  const router = useRouter();
  const { messageId } = useLocalSearchParams();
  const { colors, theme } = useTheme();
  const [notification, setNotification] = useState<NotificationItem | null>(
    null,
  );

  useEffect(() => {
    const foundNotification = mockNotifications.find((n) => n.id === messageId);
    if (foundNotification) {
      setNotification(foundNotification);
      // Mark as read when viewing
      if (!foundNotification.isRead) {
        setNotification((prev) => (prev ? { ...prev, isRead: true } : null));
      }
    }
  }, [messageId]);

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "workout":
        return <Bell size={20} color={colors.primary} />;
      case "achievement":
        return <Trophy size={20} color={colors.primary} />;
      case "reminder":
        return <Calendar size={20} color={colors.primary} />;
      case "social":
        return <Users size={20} color={colors.primary} />;
      case "system":
        return <Settings size={20} color={colors.primary} />;
      default:
        return <Bell size={20} color={colors.primary} />;
    }
  };

  const handleToggleStar = () => {
    setNotification((prev) =>
      prev ? { ...prev, isStarred: !prev.isStarred } : null,
    );
  };

  if (!notification) {
    return (
      <SafeAreaView
        className="flex-1 items-center justify-center"
        style={{ backgroundColor: colors.background }}
      >
        <Text className="text-lg" style={{ color: colors.text }}>
          Message not found
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <SafeAreaView
        className="flex-1"
        style={{ backgroundColor: colors.background }}
      >
        <StatusBar style={theme === "dark" ? "light" : "dark"} />

        {/* Header */}
        <View
          className="px-4 py-4 border-b"
          style={{ borderBottomColor: colors.border, borderBottomWidth: 0.5 }}
        >
          <View className="flex-row items-center justify-between">
            <TouchableOpacity onPress={() => router.back()}>
              <ArrowLeft size={24} color={colors.text} />
            </TouchableOpacity>

            <View className="flex-row items-center">
              <TouchableOpacity className="mr-4" onPress={handleToggleStar}>
                <Star
                  size={24}
                  color={
                    notification.isStarred ? colors.primary : colors.textMuted
                  }
                  fill={notification.isStarred ? colors.primary : "transparent"}
                />
              </TouchableOpacity>
              <TouchableOpacity>
                <Share size={24} color={colors.text} />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Content */}
        <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
          <View className="px-4 py-6">
            {/* Message Header */}
            <View className="flex-row items-start mb-6">
              <View className="mr-4 mt-1">
                {notification.avatar ? (
                  <Image
                    source={{ uri: notification.avatar }}
                    className="w-12 h-12 rounded-full"
                  />
                ) : (
                  <View
                    className="w-12 h-12 rounded-full items-center justify-center"
                    style={{ backgroundColor: colors.cardBackground }}
                  >
                    {getTypeIcon(notification.type)}
                  </View>
                )}
              </View>

              <View className="flex-1">
                <Text
                  className="text-xl font-bold mb-2"
                  style={{ color: colors.text }}
                >
                  {notification.title}
                </Text>
                <Text className="text-sm" style={{ color: colors.textMuted }}>
                  {notification.time}
                </Text>
              </View>
            </View>

            {/* Message Content */}
            <View
              className="p-4 rounded-2xl mb-6"
              style={{ backgroundColor: colors.cardBackground }}
            >
              <Text
                className="text-base leading-6"
                style={{ color: colors.text }}
              >
                {notification.message}
              </Text>
            </View>

            {/* Action Buttons */}
            {notification.type === "social" &&
              notification.title.includes("Challenge") && (
                <View className="flex-row space-x-3">
                  <TouchableOpacity
                    className="flex-1 py-3 rounded-xl items-center"
                    style={{ backgroundColor: colors.primary }}
                  >
                    <Text className="text-base font-semibold text-black">
                      Accept Challenge
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    className="flex-1 py-3 rounded-xl items-center border"
                    style={{ borderColor: colors.border }}
                  >
                    <Text
                      className="text-base font-semibold"
                      style={{ color: colors.text }}
                    >
                      Decline
                    </Text>
                  </TouchableOpacity>
                </View>
              )}

            {notification.type === "system" &&
              notification.title.includes("Report") && (
                <TouchableOpacity
                  className="py-3 rounded-xl items-center"
                  style={{ backgroundColor: colors.primary }}
                >
                  <Text className="text-base font-semibold text-black">
                    View Report
                  </Text>
                </TouchableOpacity>
              )}

            {notification.type === "reminder" && (
              <TouchableOpacity
                className="py-3 rounded-xl items-center"
                style={{ backgroundColor: colors.primary }}
              >
                <Text className="text-base font-semibold text-black">
                  Start Workout
                </Text>
              </TouchableOpacity>
            )}
          </View>
        </ScrollView>
      </SafeAreaView>
    </>
  );
}
