import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import {
  ChevronLeft,
  ChevronRight,
  User,
  Calendar,
  Ruler,
  Weight,
} from "lucide-react-native";
import { useRouter } from "expo-router";
import { useTheme } from "@/contexts/ThemeContext";
import React, { useState } from "react";

export default function InfoScreen() {
  const router = useRouter();
  const { colors, theme } = useTheme();
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [gender, setGender] = useState("");

  const handleContinue = () => {
    // TODO: Save user info to storage or context
    router.push("/onboarding/age");
  };

  const isFormValid = true;

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: colors.background,
      }}
    >
      <StatusBar style={theme === "dark" ? "light" : "dark"} />
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        {/* Header */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            paddingHorizontal: 24,
            paddingTop: 20,
            paddingBottom: 40,
          }}
        >
          <TouchableOpacity
            onPress={() => router.back()}
            style={{
              width: 48,
              height: 48,
              borderRadius: 12,
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: colors.cardBackground,
            }}
          >
            <ChevronLeft size={20} color={colors.text} />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => router.push("/dashboard")}>
            <Text
              style={{
                color: colors.textMuted,
                fontSize: 16,
                fontWeight: "500",
              }}
            >
              Skip
            </Text>
          </TouchableOpacity>
        </View>

        {/* Content Container */}
        <View
          style={{
            flex: 1,
            alignItems: "center",
            justifyContent: "center",
            paddingHorizontal: 40,
          }}
        >
          {/* Icon Container */}
          <View
            style={{
              width: 120,
              height: 120,
              borderRadius: 20,
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: colors.cardBackground,
              marginBottom: 40,
            }}
          >
            <User size={48} color={colors.primary} />
          </View>

          {/* Content */}
          <View
            style={{ alignItems: "center", width: "100%", marginBottom: 40 }}
          >
            <Text
              style={{
                color: colors.textMuted,
                fontSize: 14,
                fontWeight: "500",
                marginBottom: 12,
                textAlign: "center",
              }}
            >
              Personal Information
            </Text>
            <Text
              style={{
                color: colors.text,
                fontSize: 28,
                fontWeight: "bold",
                marginBottom: 20,
                textAlign: "center",
                lineHeight: 34,
              }}
            >
              Tell us about yourself
            </Text>
            <Text
              style={{
                color: colors.textSecondary,
                fontSize: 16,
                textAlign: "center",
                lineHeight: 24,
                paddingHorizontal: 20,
              }}
            >
              This helps us create a personalized fitness plan for you
            </Text>
          </View>

          <ScrollView
            className="flex-1 w-full"
            showsVerticalScrollIndicator={false}
          >
            <View className="px-6">
              {/* Form */}

              <View className="space-y-6">
                {/* Name Input */}
                <View>
                  <Text
                    className="text-sm font-medium mb-2"
                    style={{ color: colors.text }}
                  >
                    Full Name
                  </Text>
                  <View className="flex-row items-center">
                    <View
                      className="w-12 h-12 rounded-xl items-center justify-center mr-3"
                      style={{ backgroundColor: colors.cardBackground }}
                    >
                      <User size={20} color={colors.primary} />
                    </View>
                    <TextInput
                      className="flex-1 px-4 py-4 rounded-xl border text-base"
                      style={{
                        backgroundColor: colors.cardBackground,
                        borderColor: colors.border,
                        color: colors.text,
                      }}
                      placeholder="Enter your full name"
                      placeholderTextColor={colors.textMuted}
                      value={name}
                      onChangeText={setName}
                      autoCapitalize="words"
                    />
                  </View>
                </View>

                {/* Age Input */}
                <View>
                  <Text
                    className="text-sm font-medium mb-2"
                    style={{ color: colors.text }}
                  >
                    Age
                  </Text>
                  <View className="flex-row items-center">
                    <View
                      className="w-12 h-12 rounded-xl items-center justify-center mr-3"
                      style={{ backgroundColor: colors.cardBackground }}
                    >
                      <Calendar size={20} color={colors.primary} />
                    </View>
                    <TextInput
                      className="flex-1 px-4 py-4 rounded-xl border text-base"
                      style={{
                        backgroundColor: colors.cardBackground,
                        borderColor: colors.border,
                        color: colors.text,
                      }}
                      placeholder="Enter your age"
                      placeholderTextColor={colors.textMuted}
                      value={age}
                      onChangeText={setAge}
                      keyboardType="numeric"
                    />
                  </View>
                </View>

                {/* Height Input */}
                <View>
                  <Text
                    className="text-sm font-medium mb-2"
                    style={{ color: colors.text }}
                  >
                    Height (cm)
                  </Text>
                  <View className="flex-row items-center">
                    <View
                      className="w-12 h-12 rounded-xl items-center justify-center mr-3"
                      style={{ backgroundColor: colors.cardBackground }}
                    >
                      <Ruler size={20} color={colors.primary} />
                    </View>
                    <TextInput
                      className="flex-1 px-4 py-4 rounded-xl border text-base"
                      style={{
                        backgroundColor: colors.cardBackground,
                        borderColor: colors.border,
                        color: colors.text,
                      }}
                      placeholder="Enter your height"
                      placeholderTextColor={colors.textMuted}
                      value={height}
                      onChangeText={setHeight}
                      keyboardType="numeric"
                    />
                  </View>
                </View>

                {/* Weight Input */}
                <View>
                  <Text
                    className="text-sm font-medium mb-2"
                    style={{ color: colors.text }}
                  >
                    Weight (kg)
                  </Text>
                  <View className="flex-row items-center">
                    <View
                      className="w-12 h-12 rounded-xl items-center justify-center mr-3"
                      style={{ backgroundColor: colors.cardBackground }}
                    >
                      <Weight size={20} color={colors.primary} />
                    </View>
                    <TextInput
                      className="flex-1 px-4 py-4 rounded-xl border text-base"
                      style={{
                        backgroundColor: colors.cardBackground,
                        borderColor: colors.border,
                        color: colors.text,
                      }}
                      placeholder="Enter your weight"
                      placeholderTextColor={colors.textMuted}
                      value={weight}
                      onChangeText={setWeight}
                      keyboardType="numeric"
                    />
                  </View>
                </View>

                {/* Gender Selection */}
                <View>
                  <Text
                    className="text-sm font-medium mb-3"
                    style={{ color: colors.text }}
                  >
                    Gender
                  </Text>
                  <View className="flex-row space-x-3">
                    {["Male", "Female", "Other"].map((option) => (
                      <TouchableOpacity
                        key={option}
                        className="flex-1 py-3 rounded-xl border items-center"
                        style={{
                          backgroundColor:
                            gender === option
                              ? colors.primary
                              : colors.cardBackground,
                          borderColor:
                            gender === option ? colors.primary : colors.border,
                        }}
                        onPress={() => setGender(option)}
                      >
                        <Text
                          className="font-medium"
                          style={{
                            color:
                              gender === option
                                ? colors.background
                                : colors.text,
                          }}
                        >
                          {option}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>
              </View>
            </View>
          </ScrollView>

          {/* Bottom Actions */}
          <View
            style={{
              paddingHorizontal: 24,
              paddingBottom: 40,
              paddingTop: 30,
            }}
          >
            <TouchableOpacity
              style={{
                width: "100%",
                paddingVertical: 18,
                borderRadius: 12,
                alignItems: "center",
                justifyContent: "center",
                flexDirection: "row",
                backgroundColor: isFormValid
                  ? colors.primary
                  : colors.cardBackground,
                opacity: isFormValid ? 1 : 0.5,
              }}
              onPress={handleContinue}
              disabled={!isFormValid}
            >
              <Text
                style={{
                  fontWeight: "600",
                  fontSize: 16,
                  marginRight: 8,
                  color: isFormValid ? colors.background : colors.textSecondary,
                }}
              >
                Continue
              </Text>
              <ChevronRight
                size={18}
                color={isFormValid ? colors.background : colors.textSecondary}
              />
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
