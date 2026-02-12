import { View, Text, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { ChevronLeft, ChevronRight, Calendar } from "lucide-react-native";
import { useRouter } from "expo-router";
import { useTheme } from "@/contexts/ThemeContext";
import React, { useState } from "react";
import { AgePicker } from "@/components/ui/AgePicker";

export default function AgeScreen() {
  const router = useRouter();
  const { colors, theme } = useTheme();
  const [selectedAge, setSelectedAge] = useState(25);

  const handleContinue = () => {
    // TODO: Save selected age to storage or context
    router.push("/onboarding/goals");
  };

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: colors.background,
      }}
    >
      <StatusBar style={theme === "dark" ? "light" : "dark"} />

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
          <Calendar size={48} color={colors.primary} />
        </View>

        {/* Content */}
        <View style={{ alignItems: "center", width: "100%", marginBottom: 60 }}>
          <Text
            style={{
              color: colors.textMuted,
              fontSize: 14,
              fontWeight: "500",
              marginBottom: 12,
              textAlign: "center",
            }}
          >
            Age Selection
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
            How old are you?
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
            This helps us create age-appropriate workout plans
          </Text>
        </View>

        {/* Age Picker */}
        <View style={{ marginBottom: 60 }}>
          <AgePicker
            value={selectedAge}
            onChange={setSelectedAge}
            minValue={16}
            maxValue={80}
          />
        </View>

        {/* Bottom Actions */}
        <View
          style={{
            width: "100%",
            paddingHorizontal: 24,
            paddingBottom: 40,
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
              backgroundColor: colors.primary,
            }}
            onPress={handleContinue}
          >
            <Text
              style={{
                fontWeight: "600",
                fontSize: 16,
                marginRight: 8,
                color: colors.background,
              }}
            >
              Continue
            </Text>
            <ChevronRight size={18} color={colors.background} />
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}
