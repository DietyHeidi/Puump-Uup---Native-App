import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  TextInput,
  Alert,
  Modal,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import {
  ChevronLeft,
  Edit3,
  Camera,
  X,
  Save,
  User,
  Mail,
  Calendar,
  Ruler,
  Weight,
  Target,
  Activity,
} from "lucide-react-native";
import { useRouter } from "expo-router";
import { useTheme } from "@/contexts/ThemeContext";
import React, { useState } from "react";

export default function ProfileScreen() {
  const router = useRouter();
  const { colors, theme } = useTheme();
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [showAvatarModal, setShowAvatarModal] = useState(false);

  // Profile data state
  const [profileData, setProfileData] = useState({
    name: "Rupak Chakraborty",
    email: "rupak@example.com",
    age: "28",
    height: "175", // cm
    weight: "70", // kg
    fitnessGoal: "Weight Loss",
    activityLevel: "Moderate",
    joinDate: "2024-01-15",
    workoutsCompleted: 47,
    totalWorkoutTime: 2340, // minutes
    currentStreak: 7,
    longestStreak: 21,
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=facearea&facepad=2",
  });

  const [editData, setEditData] = useState(profileData);

  const fitnessGoals = [
    "Weight Loss",
    "Muscle Gain",
    "Maintain Weight",
    "General Fitness",
    "Endurance",
  ];
  const activityLevels = [
    "Sedentary",
    "Light",
    "Moderate",
    "Active",
    "Very Active",
  ];
  const avatarOptions = [
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=facearea&facepad=2",
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=facearea&facepad=2",
    "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=facearea&facepad=2",
    "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=facearea&facepad=2",
    "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=facearea&facepad=2",
    "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=100&h=100&fit=crop&crop=facearea&facepad=2",
  ];

  const handleSaveProfile = () => {
    setProfileData(editData);
    setIsEditingProfile(false);
    Alert.alert("Success", "Profile updated successfully!");
  };

  const handleCancelEdit = () => {
    setEditData(profileData);
    setIsEditingProfile(false);
  };

  const handleAvatarSelect = (avatarUrl: string) => {
    setEditData({ ...editData, avatar: avatarUrl });
    setShowAvatarModal(false);
  };

  const calculateBMI = () => {
    const weightNum = parseFloat(profileData.weight);
    const heightNum = parseFloat(profileData.height) / 100; // Convert cm to m
    return (weightNum / (heightNum * heightNum)).toFixed(1);
  };

  const getBMICategory = (bmi: number) => {
    if (bmi < 18.5) return { category: "Underweight", color: "#3B82F6" };
    if (bmi < 25) return { category: "Normal", color: colors.primary };
    if (bmi < 30) return { category: "Overweight", color: "#F59E0B" };
    return { category: "Obese", color: "#EF4444" };
  };

  const bmi = parseFloat(calculateBMI());
  const bmiInfo = getBMICategory(bmi);

  // Calculate additional stats
  const memberSince = () => {
    const joinDate = new Date(profileData.joinDate);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - joinDate.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const formatWorkoutTime = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    return `${hours}h ${minutes % 60}m`;
  };

  const achievements = [
    {
      id: 1,
      title: "First Workout",
      description: "Completed your first workout",
      earned: true,
      icon: "🏃",
    },
    {
      id: 2,
      title: "Week Warrior",
      description: "7 day workout streak",
      earned: true,
      icon: "🔥",
    },
    {
      id: 3,
      title: "Consistency King",
      description: "30 workouts completed",
      earned: true,
      icon: "👑",
    },
    {
      id: 4,
      title: "Marathon Master",
      description: "100 workouts completed",
      earned: false,
      icon: "🏆",
    },
    {
      id: 5,
      title: "Early Bird",
      description: "10 morning workouts",
      earned: true,
      icon: "🌅",
    },
    {
      id: 6,
      title: "Night Owl",
      description: "10 evening workouts",
      earned: false,
      icon: "🦉",
    },
  ];

  const weeklyProgress = [
    { day: "Mon", completed: true },
    { day: "Tue", completed: true },
    { day: "Wed", completed: true },
    { day: "Thu", completed: true },
    { day: "Fri", completed: true },
    { day: "Sat", completed: true },
    { day: "Sun", completed: true },
  ];

  const InfoCard = ({
    icon: Icon,
    title,
    value,
    unit,
    color,
  }: {
    icon: any;
    title: string;
    value: string;
    unit?: string;
    color?: string;
  }) => (
    <View
      className="rounded-xl p-4 mb-4"
      style={{ backgroundColor: colors.cardBackground }}
    >
      <View className="flex-row items-center mb-2">
        <View
          className="w-8 h-8 rounded-full items-center justify-center mr-3"
          style={{ backgroundColor: color || colors.primary }}
        >
          <Icon size={16} color={colors.background} />
        </View>
        <Text className="text-sm font-medium" style={{ color: colors.text }}>
          {title}
        </Text>
      </View>
      <Text className="text-2xl font-bold" style={{ color: colors.text }}>
        {value}
        {unit && (
          <Text
            className="text-base font-normal"
            style={{ color: colors.textSecondary }}
          >
            {" "}
            {unit}
          </Text>
        )}
      </Text>
    </View>
  );

  return (
    <SafeAreaView
      className="flex-1"
      style={{ backgroundColor: colors.background }}
    >
      <StatusBar style={theme === "dark" ? "light" : "dark"} />

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="flex-row items-center justify-between px-4 mt-6 mb-6">
          <TouchableOpacity onPress={() => router.back()}>
            <ChevronLeft size={24} color={colors.text} />
          </TouchableOpacity>
          <Text
            className="text-headline font-semibold"
            style={{ color: colors.text }}
          >
            Profile
          </Text>
          <TouchableOpacity
            onPress={() => {
              setIsEditingProfile(true);
              setEditData(profileData);
            }}
          >
            <Edit3 size={24} color={colors.primary} />
          </TouchableOpacity>
        </View>

        {/* Profile Header */}
        <View className="items-center px-4 mb-8">
          <View className="relative mb-4">
            <Image
              source={{ uri: profileData.avatar }}
              className="w-32 h-32 rounded-full"
            />
            {/* Status indicator */}
            <View
              className="absolute bottom-2 right-2 w-8 h-8 rounded-full border-4 items-center justify-center"
              style={{
                backgroundColor: colors.primary,
                borderColor: colors.background,
              }}
            >
              <Text
                className="text-xs font-bold"
                style={{ color: colors.background }}
              >
                {profileData.currentStreak}
              </Text>
            </View>
          </View>

          <Text
            className="text-2xl font-bold mb-2"
            style={{ color: colors.text }}
          >
            {profileData.name}
          </Text>
          <Text className="text-sm mb-4" style={{ color: colors.textMuted }}>
            Member for {memberSince()} days
          </Text>

          {/* Quick Stats Row */}
          <View className="flex-row mb-4" style={{ gap: 20 }}>
            <View className="items-center">
              <Text
                className="text-xl font-bold"
                style={{ color: colors.primary }}
              >
                {profileData.workoutsCompleted}
              </Text>
              <Text className="text-xs" style={{ color: colors.textSecondary }}>
                Workouts
              </Text>
            </View>
            <View className="items-center">
              <Text
                className="text-xl font-bold"
                style={{ color: colors.primary }}
              >
                {formatWorkoutTime(profileData.totalWorkoutTime)}
              </Text>
              <Text className="text-xs" style={{ color: colors.textSecondary }}>
                Total Time
              </Text>
            </View>
            <View className="items-center">
              <Text
                className="text-xl font-bold"
                style={{ color: colors.primary }}
              >
                {profileData.currentStreak}
              </Text>
              <Text className="text-xs" style={{ color: colors.textSecondary }}>
                Day Streak
              </Text>
            </View>
          </View>
        </View>

        {/* Personal Information */}
        <View className="px-4 mb-6">
          <Text
            className="text-title2 font-bold mb-4"
            style={{ color: colors.text }}
          >
            Personal Information
          </Text>

          <View className="flex-row" style={{ gap: 12 }}>
            <View className="flex-1">
              <InfoCard
                icon={Calendar}
                title="Age"
                value={profileData.age}
                unit="years"
              />
            </View>
            <View className="flex-1">
              <InfoCard
                icon={Ruler}
                title="Height"
                value={profileData.height}
                unit="cm"
              />
            </View>
          </View>

          <View className="flex-row" style={{ gap: 12 }}>
            <View className="flex-1">
              <InfoCard
                icon={Weight}
                title="Weight"
                value={profileData.weight}
                unit="kg"
              />
            </View>
            <View className="flex-1">
              <InfoCard
                icon={Activity}
                title="BMI"
                value={calculateBMI()}
                color={bmiInfo.color}
              />
            </View>
          </View>
        </View>

        {/* Weekly Progress */}
        <View className="px-4 mb-6">
          <Text
            className="text-title2 font-bold mb-4"
            style={{ color: colors.text }}
          >
            This Week's Progress
          </Text>
          <View
            className="rounded-xl p-4"
            style={{ backgroundColor: colors.cardBackground }}
          >
            <View className="flex-row justify-between mb-2">
              {weeklyProgress.map((day, index) => (
                <View key={index} className="items-center">
                  <View
                    className="w-8 h-8 rounded-full items-center justify-center mb-1"
                    style={{
                      backgroundColor: day.completed
                        ? colors.primary
                        : colors.border,
                    }}
                  >
                    <Text
                      className="text-xs font-bold"
                      style={{
                        color: day.completed
                          ? colors.background
                          : colors.textMuted,
                      }}
                    >
                      ✓
                    </Text>
                  </View>
                  <Text
                    className="text-xs"
                    style={{ color: colors.textSecondary }}
                  >
                    {day.day}
                  </Text>
                </View>
              ))}
            </View>
            <Text
              className="text-center text-sm mt-2"
              style={{ color: colors.primary }}
            >
              Perfect Week! 🔥
            </Text>
          </View>
        </View>

        {/* Fitness Goals Section */}
        <View className="px-4 mb-6">
          <Text
            className="text-title2 font-bold mb-4"
            style={{ color: colors.text }}
          >
            Fitness Goals
          </Text>

          <View className="flex-row" style={{ gap: 12 }}>
            <View
              className="flex-1 rounded-xl p-4"
              style={{ backgroundColor: colors.cardBackground }}
            >
              <View className="flex-row items-center mb-2">
                <View
                  className="w-8 h-8 rounded-full items-center justify-center mr-3"
                  style={{ backgroundColor: colors.primary }}
                >
                  <Target size={16} color={colors.background} />
                </View>
                <Text
                  className="text-sm font-medium"
                  style={{ color: colors.text }}
                >
                  Current Goal
                </Text>
              </View>
              <Text
                className="text-lg font-semibold"
                style={{ color: colors.text }}
              >
                {profileData.fitnessGoal}
              </Text>
            </View>

            <View
              className="flex-1 rounded-xl p-4"
              style={{ backgroundColor: colors.cardBackground }}
            >
              <View className="flex-row items-center mb-2">
                <View
                  className="w-8 h-8 rounded-full items-center justify-center mr-3"
                  style={{ backgroundColor: colors.primary }}
                >
                  <Activity size={16} color={colors.background} />
                </View>
                <Text
                  className="text-sm font-medium"
                  style={{ color: colors.text }}
                >
                  Activity Level
                </Text>
              </View>
              <Text
                className="text-lg font-semibold"
                style={{ color: colors.text }}
              >
                {profileData.activityLevel}
              </Text>
            </View>
          </View>
        </View>

        {/* Achievements Section */}
        <View className="px-4 mb-6">
          <Text
            className="text-title2 font-bold mb-4"
            style={{ color: colors.text }}
          >
            Achievements ({achievements.filter((a) => a.earned).length}/
            {achievements.length})
          </Text>

          <View className="flex-row flex-wrap" style={{ gap: 12 }}>
            {achievements.map((achievement) => (
              <View
                key={achievement.id}
                className="rounded-xl p-3 items-center"
                style={{
                  backgroundColor: achievement.earned
                    ? colors.cardBackground
                    : `${colors.cardBackground}80`,
                  width: "30%",
                  opacity: achievement.earned ? 1 : 0.5,
                }}
              >
                <Text className="text-2xl mb-1">{achievement.icon}</Text>
                <Text
                  className="text-xs font-semibold text-center"
                  style={{ color: colors.text }}
                >
                  {achievement.title}
                </Text>
                <Text
                  className="text-xs text-center mt-1"
                  style={{ color: colors.textSecondary }}
                  numberOfLines={2}
                >
                  {achievement.description}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Statistics Section */}
        <View className="px-4 mb-6">
          <Text
            className="text-title2 font-bold mb-4"
            style={{ color: colors.text }}
          >
            Statistics
          </Text>

          <View className="flex-row" style={{ gap: 12 }}>
            <View
              className="flex-1 rounded-xl p-4"
              style={{ backgroundColor: colors.cardBackground }}
            >
              <Text
                className="text-sm mb-1"
                style={{ color: colors.textSecondary }}
              >
                Longest Streak
              </Text>
              <Text
                className="text-2xl font-bold"
                style={{ color: colors.primary }}
              >
                {profileData.longestStreak}
              </Text>
              <Text className="text-xs" style={{ color: colors.textMuted }}>
                days
              </Text>
            </View>

            <View
              className="flex-1 rounded-xl p-4"
              style={{ backgroundColor: colors.cardBackground }}
            >
              <Text
                className="text-sm mb-1"
                style={{ color: colors.textSecondary }}
              >
                Avg. Workout
              </Text>
              <Text
                className="text-2xl font-bold"
                style={{ color: colors.primary }}
              >
                {Math.round(
                  profileData.totalWorkoutTime / profileData.workoutsCompleted,
                )}
              </Text>
              <Text className="text-xs" style={{ color: colors.textMuted }}>
                minutes
              </Text>
            </View>
          </View>

          <View className="flex-row mt-3" style={{ gap: 12 }}>
            <View
              className="flex-1 rounded-xl p-4"
              style={{ backgroundColor: colors.cardBackground }}
            >
              <Text
                className="text-sm mb-1"
                style={{ color: colors.textSecondary }}
              >
                This Month
              </Text>
              <Text
                className="text-2xl font-bold"
                style={{ color: colors.primary }}
              >
                12
              </Text>
              <Text className="text-xs" style={{ color: colors.textMuted }}>
                workouts
              </Text>
            </View>

            <View
              className="flex-1 rounded-xl p-4"
              style={{ backgroundColor: colors.cardBackground }}
            >
              <Text
                className="text-sm mb-1"
                style={{ color: colors.textSecondary }}
              >
                Total Hours
              </Text>
              <Text
                className="text-2xl font-bold"
                style={{ color: colors.primary }}
              >
                {Math.floor(profileData.totalWorkoutTime / 60)}
              </Text>
              <Text className="text-xs" style={{ color: colors.textMuted }}>
                hours
              </Text>
            </View>
          </View>
        </View>

        {/* Bottom spacing */}
        <View className="h-8" />
      </ScrollView>

      {/* Profile Edit Modal */}
      <Modal
        visible={isEditingProfile}
        transparent={true}
        animationType="slide"
        onRequestClose={handleCancelEdit}
      >
        <View className="flex-1" style={{ backgroundColor: colors.background }}>
          <SafeAreaView className="flex-1">
            {/* Header */}
            <View
              className="flex-row items-center justify-between px-6 py-4 border-b"
              style={{ borderBottomColor: colors.border }}
            >
              <TouchableOpacity onPress={handleCancelEdit}>
                <X size={24} color={colors.textSecondary} />
              </TouchableOpacity>
              <Text
                className="text-lg font-semibold"
                style={{ color: colors.text }}
              >
                Edit Profile
              </Text>
              <TouchableOpacity onPress={handleSaveProfile}>
                <Text
                  className="text-base font-semibold"
                  style={{ color: colors.primary }}
                >
                  Save
                </Text>
              </TouchableOpacity>
            </View>

            <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
              {/* Avatar Section */}
              <View className="items-center py-8 px-6">
                <TouchableOpacity
                  className="relative mb-4"
                  onPress={() => setShowAvatarModal(true)}
                  activeOpacity={0.8}
                >
                  <Image
                    source={{ uri: editData.avatar }}
                    className="w-32 h-32 rounded-full"
                  />
                  <View
                    className="absolute bottom-2 right-2 w-10 h-10 rounded-full items-center justify-center shadow-lg"
                    style={{
                      backgroundColor: colors.primary,
                      shadowColor: colors.primary,
                      shadowOffset: { width: 0, height: 2 },
                      shadowOpacity: 0.3,
                      shadowRadius: 4,
                      elevation: 5,
                    }}
                  >
                    <Camera size={20} color={colors.background} />
                  </View>
                </TouchableOpacity>
                <Text
                  className="text-base font-medium"
                  style={{ color: colors.text }}
                >
                  Profile Photo
                </Text>
                <Text
                  className="text-sm mt-1"
                  style={{ color: colors.textSecondary }}
                >
                  Tap to change your avatar
                </Text>
              </View>

              {/* Form Sections */}
              <View className="px-6">
                {/* Basic Information Card */}
                <View
                  className="rounded-2xl p-6 mb-6"
                  style={{ backgroundColor: colors.cardBackground }}
                >
                  <View className="flex-row items-center mb-6">
                    <View
                      className="w-10 h-10 rounded-full items-center justify-center mr-3"
                      style={{ backgroundColor: colors.primary }}
                    >
                      <User size={20} color={colors.background} />
                    </View>
                    <Text
                      className="text-lg font-bold"
                      style={{ color: colors.text }}
                    >
                      Basic Information
                    </Text>
                  </View>

                  {/* Name Field */}
                  <View className="mb-5">
                    <Text
                      className="text-sm font-semibold mb-3"
                      style={{ color: colors.text }}
                    >
                      Full Name
                    </Text>
                    <TextInput
                      className="px-4 py-4 rounded-xl text-base"
                      style={{
                        backgroundColor: colors.background,
                        borderWidth: 1.5,
                        borderColor: colors.border,
                        color: colors.text,
                      }}
                      value={editData.name}
                      onChangeText={(text) =>
                        setEditData({ ...editData, name: text })
                      }
                      placeholder="Enter your full name"
                      placeholderTextColor={colors.textMuted}
                    />
                  </View>

                  {/* Email Field */}
                  <View className="mb-5">
                    <Text
                      className="text-sm font-semibold mb-3"
                      style={{ color: colors.text }}
                    >
                      Email Address
                    </Text>
                    <TextInput
                      className="px-4 py-4 rounded-xl text-base"
                      style={{
                        backgroundColor: colors.background,
                        borderWidth: 1.5,
                        borderColor: colors.border,
                        color: colors.text,
                      }}
                      value={editData.email}
                      onChangeText={(text) =>
                        setEditData({ ...editData, email: text })
                      }
                      placeholder="Enter your email"
                      placeholderTextColor={colors.textMuted}
                      keyboardType="email-address"
                      autoCapitalize="none"
                    />
                  </View>

                  {/* Age Field */}
                  <View>
                    <Text
                      className="text-sm font-semibold mb-3"
                      style={{ color: colors.text }}
                    >
                      Age
                    </Text>
                    <TextInput
                      className="px-4 py-4 rounded-xl text-base"
                      style={{
                        backgroundColor: colors.background,
                        borderWidth: 1.5,
                        borderColor: colors.border,
                        color: colors.text,
                      }}
                      value={editData.age}
                      onChangeText={(text) =>
                        setEditData({ ...editData, age: text })
                      }
                      placeholder="Enter your age"
                      placeholderTextColor={colors.textMuted}
                      keyboardType="numeric"
                    />
                  </View>
                </View>

                {/* Physical Stats Card */}
                <View
                  className="rounded-2xl p-6 mb-6"
                  style={{ backgroundColor: colors.cardBackground }}
                >
                  <View className="flex-row items-center mb-6">
                    <View
                      className="w-10 h-10 rounded-full items-center justify-center mr-3"
                      style={{ backgroundColor: colors.primary }}
                    >
                      <Activity size={20} color={colors.background} />
                    </View>
                    <Text
                      className="text-lg font-bold"
                      style={{ color: colors.text }}
                    >
                      Physical Stats
                    </Text>
                  </View>

                  <View className="flex-row" style={{ gap: 16 }}>
                    {/* Height Field */}
                    <View className="flex-1">
                      <Text
                        className="text-sm font-semibold mb-3"
                        style={{ color: colors.text }}
                      >
                        Height
                      </Text>
                      <TextInput
                        className="px-4 py-4 rounded-xl text-base text-center"
                        style={{
                          backgroundColor: colors.background,
                          borderWidth: 1.5,
                          borderColor: colors.border,
                          color: colors.text,
                        }}
                        value={editData.height}
                        onChangeText={(text) =>
                          setEditData({ ...editData, height: text })
                        }
                        placeholder="175"
                        placeholderTextColor={colors.textMuted}
                        keyboardType="numeric"
                      />
                      <Text
                        className="text-xs text-center mt-2"
                        style={{ color: colors.textSecondary }}
                      >
                        cm
                      </Text>
                    </View>

                    {/* Weight Field */}
                    <View className="flex-1">
                      <Text
                        className="text-sm font-semibold mb-3"
                        style={{ color: colors.text }}
                      >
                        Weight
                      </Text>
                      <TextInput
                        className="px-4 py-4 rounded-xl text-base text-center"
                        style={{
                          backgroundColor: colors.background,
                          borderWidth: 1.5,
                          borderColor: colors.border,
                          color: colors.text,
                        }}
                        value={editData.weight}
                        onChangeText={(text) =>
                          setEditData({ ...editData, weight: text })
                        }
                        placeholder="70"
                        placeholderTextColor={colors.textMuted}
                        keyboardType="numeric"
                      />
                      <Text
                        className="text-xs text-center mt-2"
                        style={{ color: colors.textSecondary }}
                      >
                        kg
                      </Text>
                    </View>
                  </View>
                </View>

                {/* Fitness Goals Card */}
                <View
                  className="rounded-2xl p-6 mb-6"
                  style={{ backgroundColor: colors.cardBackground }}
                >
                  <View className="flex-row items-center mb-6">
                    <View
                      className="w-10 h-10 rounded-full items-center justify-center mr-3"
                      style={{ backgroundColor: colors.primary }}
                    >
                      <Target size={20} color={colors.background} />
                    </View>
                    <Text
                      className="text-lg font-bold"
                      style={{ color: colors.text }}
                    >
                      Fitness Goals
                    </Text>
                  </View>

                  {/* Fitness Goal Selection */}
                  <View className="mb-6">
                    <Text
                      className="text-sm font-semibold mb-4"
                      style={{ color: colors.text }}
                    >
                      Primary Goal
                    </Text>
                    <View className="flex-row flex-wrap" style={{ gap: 8 }}>
                      {fitnessGoals.map((goal) => (
                        <TouchableOpacity
                          key={goal}
                          className="px-4 py-3 rounded-xl"
                          style={{
                            backgroundColor:
                              editData.fitnessGoal === goal
                                ? colors.primary
                                : colors.background,
                            borderWidth: 1.5,
                            borderColor:
                              editData.fitnessGoal === goal
                                ? colors.primary
                                : colors.border,
                          }}
                          onPress={() =>
                            setEditData({ ...editData, fitnessGoal: goal })
                          }
                          activeOpacity={0.7}
                        >
                          <Text
                            className="text-sm font-semibold"
                            style={{
                              color:
                                editData.fitnessGoal === goal
                                  ? colors.background
                                  : colors.text,
                            }}
                          >
                            {goal}
                          </Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                  </View>

                  {/* Activity Level Selection */}
                  <View>
                    <Text
                      className="text-sm font-semibold mb-4"
                      style={{ color: colors.text }}
                    >
                      Activity Level
                    </Text>
                    <View className="flex-row flex-wrap" style={{ gap: 8 }}>
                      {activityLevels.map((level) => (
                        <TouchableOpacity
                          key={level}
                          className="px-4 py-3 rounded-xl"
                          style={{
                            backgroundColor:
                              editData.activityLevel === level
                                ? colors.primary
                                : colors.background,
                            borderWidth: 1.5,
                            borderColor:
                              editData.activityLevel === level
                                ? colors.primary
                                : colors.border,
                          }}
                          onPress={() =>
                            setEditData({ ...editData, activityLevel: level })
                          }
                          activeOpacity={0.7}
                        >
                          <Text
                            className="text-sm font-semibold"
                            style={{
                              color:
                                editData.activityLevel === level
                                  ? colors.background
                                  : colors.text,
                            }}
                          >
                            {level}
                          </Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                  </View>
                </View>
              </View>

              {/* Bottom spacing */}
              <View className="h-8" />
            </ScrollView>
          </SafeAreaView>
        </View>
      </Modal>

      {/* Avatar Selection Modal */}
      <Modal
        visible={showAvatarModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowAvatarModal(false)}
      >
        <View
          className="flex-1 justify-center items-center"
          style={{ backgroundColor: "rgba(0, 0, 0, 0.5)" }}
        >
          <View
            className="rounded-2xl p-6 m-4"
            style={{ backgroundColor: colors.cardBackground, width: "90%" }}
          >
            <View className="flex-row justify-between items-center mb-4">
              <Text
                className="text-lg font-bold"
                style={{ color: colors.text }}
              >
                Choose Avatar
              </Text>
              <TouchableOpacity onPress={() => setShowAvatarModal(false)}>
                <X size={24} color={colors.textSecondary} />
              </TouchableOpacity>
            </View>

            <View
              className="flex-row flex-wrap justify-center"
              style={{ gap: 16 }}
            >
              {avatarOptions.map((avatarUrl, index) => (
                <TouchableOpacity
                  key={index}
                  onPress={() => handleAvatarSelect(avatarUrl)}
                  className="relative"
                >
                  <Image
                    source={{ uri: avatarUrl }}
                    className="w-16 h-16 rounded-full"
                  />
                  {editData.avatar === avatarUrl && (
                    <View
                      className="absolute inset-0 rounded-full border-4 items-center justify-center"
                      style={{
                        borderColor: colors.primary,
                        backgroundColor: "rgba(0, 0, 0, 0.3)",
                      }}
                    >
                      <View
                        className="w-6 h-6 rounded-full items-center justify-center"
                        style={{ backgroundColor: colors.primary }}
                      >
                        <Text
                          className="text-xs font-bold"
                          style={{ color: colors.background }}
                        >
                          ✓
                        </Text>
                      </View>
                    </View>
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
