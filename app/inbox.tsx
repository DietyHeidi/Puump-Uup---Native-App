import { View, Text, ScrollView, TouchableOpacity, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import {
  ArrowLeft,
  MoreHorizontal,
  Check,
  Star,
  Bell,
  Trophy,
  Calendar,
  Users,
  Settings,
} from "lucide-react-native";
import { useRouter } from "expo-router";
import { useTheme } from "@/contexts/ThemeContext";
import React, { useState } from "react";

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
      "Great job on completing your 45-minute HIIT session. You burned 420 calories!",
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
    message: "You've completed 7 days in a row! Keep up the momentum.",
    time: "1h ago",
    isRead: false,
    isStarred: false,
    type: "achievement",
  },
  {
    id: "3",
    title: "Workout Reminder",
    message: "Time for your evening yoga session. Don't forget to stretch!",
    time: "3h ago",
    isRead: true,
    isStarred: false,
    type: "reminder",
  },
  {
    id: "4",
    title: "Friend Challenge",
    message: "Sarah challenged you to a 30-day fitness challenge. Accept now!",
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
    message: "Your weekly fitness report is ready. Check your progress!",
    time: "1d ago",
    isRead: true,
    isStarred: false,
    type: "system",
  },
];

function NotificationItem({
  notification,
  onToggleRead,
  onToggleStar,
  onPress,
}: {
  notification: NotificationItem;
  onToggleRead: (id: string) => void;
  onToggleStar: (id: string) => void;
  onPress: (id: string) => void;
}) {
  const { colors } = useTheme();

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "workout":
        return <Bell size={14} color={colors.primary} />;
      case "achievement":
        return <Trophy size={14} color={colors.primary} />;
      case "reminder":
        return <Calendar size={14} color={colors.primary} />;
      case "social":
        return <Users size={14} color={colors.primary} />;
      case "system":
        return <Settings size={14} color={colors.primary} />;
      default:
        return <Bell size={14} color={colors.primary} />;
    }
  };

  return (
    <TouchableOpacity
      className="px-4 py-4 border-b"
      style={{
        backgroundColor: colors.background,
        borderBottomColor: colors.border,
        borderBottomWidth: 0.5,
      }}
      activeOpacity={0.7}
      onPress={() => onPress(notification.id)}
    >
      <View className="flex-row items-start">
        {/* Icon and Avatar */}
        <View className="mr-3 mt-1 relative">
          {/* Always show type icon */}
          <View
            className="w-8 h-8 rounded-full items-center justify-center"
            style={{ backgroundColor: colors.cardBackground }}
          >
            {getTypeIcon(notification.type)}
          </View>

          {/* Show avatar as overlay if available */}
          {notification.avatar && (
            <View className="absolute -top-1 -right-1">
              <Image
                source={{ uri: notification.avatar }}
                className="w-5 h-5 rounded-full border"
                style={{ borderColor: colors.background }}
              />
            </View>
          )}
        </View>

        {/* Content */}
        <View className="flex-1">
          <View className="flex-row items-center justify-between mb-1">
            <Text
              className="text-base font-semibold"
              style={{
                color: notification.isRead ? colors.textSecondary : colors.text,
              }}
              numberOfLines={1}
            >
              {notification.title}
            </Text>
            <Text className="text-xs" style={{ color: colors.textMuted }}>
              {notification.time}
            </Text>
          </View>

          <Text
            className="text-sm leading-5"
            style={{ color: colors.textSecondary }}
            numberOfLines={2}
          >
            {notification.message}
          </Text>

          {!notification.isRead && (
            <TouchableOpacity
              className="mt-2 self-start"
              onPress={(e) => {
                e.stopPropagation();
                onToggleRead(notification.id);
              }}
            >
              <Text
                className="text-xs font-medium"
                style={{ color: colors.primary }}
              >
                Mark as read
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
}

export default function Inbox() {
  const router = useRouter();
  const { colors, theme } = useTheme();
  const [notifications, setNotifications] = useState(mockNotifications);
  const [filter, setFilter] = useState<"all" | "unread">("all");

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const filteredNotifications = notifications.filter((notification) => {
    if (filter === "unread") {
      return !notification.isRead;
    }
    return true;
  });

  const handleToggleRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((notification) =>
        notification.id === id
          ? { ...notification, isRead: !notification.isRead }
          : notification,
      ),
    );
  };

  const handleToggleStar = (id: string) => {
    setNotifications((prev) =>
      prev.map((notification) =>
        notification.id === id
          ? { ...notification, isStarred: !notification.isStarred }
          : notification,
      ),
    );
  };

  const handleMarkAllAsRead = () => {
    setNotifications((prev) =>
      prev.map((notification) => ({ ...notification, isRead: true })),
    );
  };

  const handleNotificationPress = (id: string) => {
    router.push(`/inbox/${id}`);
  };

  return (
    <SafeAreaView
      className="flex-1"
      style={{ backgroundColor: colors.background }}
    >
      <StatusBar style={theme === "dark" ? "light" : "dark"} />

      {/* Minimal Header */}
      <View
        className="px-4 py-4 border-b"
        style={{ borderBottomColor: colors.border, borderBottomWidth: 0.5 }}
      >
        <View className="flex-row items-center justify-between">
          <TouchableOpacity onPress={() => router.back()}>
            <ArrowLeft size={24} color={colors.text} />
          </TouchableOpacity>

          <Text className="text-xl font-bold" style={{ color: colors.text }}>
            Inbox
          </Text>

          <TouchableOpacity onPress={handleMarkAllAsRead}>
            <MoreHorizontal size={24} color={colors.text} />
          </TouchableOpacity>
        </View>

        {/* Simple Filter */}
        {unreadCount > 0 && (
          <View className="flex-row mt-4">
            <TouchableOpacity className="mr-4" onPress={() => setFilter("all")}>
              <Text
                className="text-base font-medium"
                style={{
                  color: filter === "all" ? colors.text : colors.textMuted,
                }}
              >
                All ({notifications.length})
              </Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setFilter("unread")}>
              <Text
                className="text-base font-medium"
                style={{
                  color: filter === "unread" ? colors.text : colors.textMuted,
                }}
              >
                Unread ({unreadCount})
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      {/* Notifications List */}
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {filteredNotifications.length > 0 ? (
          filteredNotifications.map((notification) => (
            <NotificationItem
              key={notification.id}
              notification={notification}
              onToggleRead={handleToggleRead}
              onToggleStar={handleToggleStar}
              onPress={handleNotificationPress}
            />
          ))
        ) : (
          <View className="flex-1 items-center justify-center py-20">
            <Text
              className="text-lg font-medium mb-2"
              style={{ color: colors.text }}
            >
              No notifications
            </Text>
            <Text
              className="text-base text-center"
              style={{ color: colors.textSecondary }}
            >
              {filter === "unread"
                ? "All caught up!"
                : "Check back later for updates"}
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
