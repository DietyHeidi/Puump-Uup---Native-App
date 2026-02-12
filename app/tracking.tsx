import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  Modal,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import {
  ArrowLeft,
  Plus,
  Calendar,
  TrendingUp,
  Heart,
  Activity,
  Zap,
  Target,
  Clock,
  Droplets,
} from "lucide-react-native";
import { useTheme } from "@/contexts/ThemeContext";
import CalendarView from "@/components/ui/CalendarView";
import MetricCard from "@/components/ui/MetricCard";
import Button from "@/components/ui/Button";
import * as Haptics from "expo-haptics";

interface KPI {
  id: string;
  name: string;
  unit: string;
  icon: any;
  color: string;
  target?: number;
}

interface KPIEntry {
  id: string;
  kpiId: string;
  value: number;
  date: string;
  timestamp: number;
}

const DEFAULT_KPIS: KPI[] = [
  {
    id: "weight",
    name: "Weight",
    unit: "kg",
    icon: TrendingUp,
    color: "#3B82F6",
    target: 70,
  },
  {
    id: "steps",
    name: "Steps",
    unit: "steps",
    icon: Activity,
    color: "#10B981",
    target: 10000,
  },
  {
    id: "calories",
    name: "Calories Burned",
    unit: "kcal",
    icon: Zap,
    color: "#F59E0B",
    target: 500,
  },
  {
    id: "heart_rate",
    name: "Resting Heart Rate",
    unit: "bpm",
    icon: Heart,
    color: "#EF4444",
    target: 60,
  },
  {
    id: "sleep",
    name: "Sleep Duration",
    unit: "hours",
    icon: Clock,
    color: "#8B5CF6",
    target: 8,
  },
  {
    id: "water",
    name: "Water Intake",
    unit: "liters",
    icon: Droplets,
    color: "#06B6D4",
    target: 2.5,
  },
];

export default function TrackingPage() {
  const router = useRouter();
  const { colors } = useTheme();
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(
    new Date(),
  );
  const [showAddEntry, setShowAddEntry] = useState(false);
  const [kpis, setKpis] = useState<KPI[]>(DEFAULT_KPIS);
  const [entries, setEntries] = useState<KPIEntry[]>([]);
  const [newEntryValues, setNewEntryValues] = useState<{
    [key: string]: string;
  }>({});
  const [viewMode, setViewMode] = useState<"calendar" | "overview">("overview");

  // Generate sample data for demonstration
  useEffect(() => {
    const sampleEntries: KPIEntry[] = [];
    const today = new Date();

    // Generate entries for the last 30 days
    for (let i = 0; i < 30; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateString = date.toISOString().split("T")[0];

      // Add some random entries (not every day, not every KPI)
      if (Math.random() > 0.3) {
        DEFAULT_KPIS.forEach((kpi) => {
          if (Math.random() > 0.4) {
            const baseValue = kpi.target || 50;
            const variation = baseValue * 0.2;
            const value = baseValue + (Math.random() - 0.5) * variation;

            sampleEntries.push({
              id: `${kpi.id}-${dateString}-${Date.now()}-${Math.random()}`,
              kpiId: kpi.id,
              value: Math.round(value * 100) / 100,
              date: dateString,
              timestamp: date.getTime(),
            });
          }
        });
      }
    }

    setEntries(sampleEntries);
  }, []);

  const getEntriesForDate = (date: Date) => {
    const dateString = date.toISOString().split("T")[0];
    return entries.filter((entry) => entry.date === dateString);
  };

  const getLatestEntryForKPI = (kpiId: string) => {
    const kpiEntries = entries.filter((entry) => entry.kpiId === kpiId);
    return kpiEntries.sort((a, b) => b.timestamp - a.timestamp)[0];
  };

  const handleAddEntry = () => {
    const today = new Date().toISOString().split("T")[0];
    const newEntries: KPIEntry[] = [];

    Object.entries(newEntryValues).forEach(([kpiId, value]) => {
      if (value && value.trim() !== "") {
        const numValue = parseFloat(value);
        if (!isNaN(numValue)) {
          newEntries.push({
            id: `${kpiId}-${today}-${Date.now()}-${Math.random()}`,
            kpiId,
            value: numValue,
            date: today,
            timestamp: Date.now(),
          });
        }
      }
    });

    if (newEntries.length > 0) {
      setEntries((prev) => [...prev, ...newEntries]);
      setNewEntryValues({});
      setShowAddEntry(false);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } else {
      Alert.alert("No Data", "Please enter at least one KPI value.");
    }
  };

  const renderKPIOverview = () => {
    return (
      <ScrollView
        className="flex-1 px-6 pt-6"
        showsVerticalScrollIndicator={false}
      >
        {/* Header Section */}
        <View className="mb-8">
          <Text
            className="text-2xl font-bold mb-2"
            style={{ color: colors.text }}
          >
            Your Metrics
          </Text>
          <Text className="text-base" style={{ color: colors.textSecondary }}>
            Track your daily health and fitness progress
          </Text>
        </View>

        {/* Metrics Grid */}
        <View className="flex-row flex-wrap justify-between mb-8">
          {kpis.map((kpi) => {
            const latestEntry = getLatestEntryForKPI(kpi.id);
            const IconComponent = kpi.icon;

            return (
              <View key={kpi.id} className="w-[48%] mb-4">
                <View
                  className="rounded-2xl p-5 border"
                  style={{
                    backgroundColor: colors.cardBackground,
                    borderColor: colors.border + "20",
                  }}
                >
                  <View className="flex-row justify-between items-start mb-4">
                    <View className="flex-1">
                      <Text
                        className="text-sm font-medium mb-1"
                        style={{ color: colors.textSecondary }}
                      >
                        {kpi.name}
                      </Text>
                      <Text
                        className="text-2xl font-bold"
                        style={{ color: colors.text }}
                      >
                        {latestEntry ? latestEntry.value.toString() : "--"}
                      </Text>
                      <Text
                        className="text-xs font-medium"
                        style={{ color: colors.textMuted }}
                      >
                        {kpi.unit}
                      </Text>
                    </View>
                    <View
                      className="w-10 h-10 rounded-full items-center justify-center"
                      style={{ backgroundColor: kpi.color + "15" }}
                    >
                      <IconComponent size={20} color={kpi.color} />
                    </View>
                  </View>

                  {kpi.target && (
                    <View className="flex-row items-center">
                      <View
                        className="flex-1 h-1.5 rounded-full mr-2"
                        style={{ backgroundColor: colors.border + "30" }}
                      >
                        <View
                          className="h-full rounded-full"
                          style={{
                            backgroundColor: kpi.color,
                            width: latestEntry
                              ? `${Math.min((latestEntry.value / kpi.target) * 100, 100)}%`
                              : "0%",
                          }}
                        />
                      </View>
                      <Text
                        className="text-xs font-medium"
                        style={{ color: colors.textMuted }}
                      >
                        {kpi.target}
                      </Text>
                    </View>
                  )}
                </View>
              </View>
            );
          })}
        </View>

        {/* Add Entry Button */}
        <View className="mb-8">
          <TouchableOpacity
            onPress={() => setShowAddEntry(true)}
            className="rounded-2xl p-6 border-2 border-dashed items-center justify-center"
            style={{
              borderColor: colors.primary + "40",
              backgroundColor: colors.primary + "08",
            }}
          >
            <View
              className="w-12 h-12 rounded-full items-center justify-center mb-3"
              style={{ backgroundColor: colors.primary + "20" }}
            >
              <Plus size={24} color={colors.primary} />
            </View>
            <Text
              className="text-lg font-semibold mb-1"
              style={{ color: colors.primary }}
            >
              Add New Entry
            </Text>
            <Text
              className="text-sm text-center"
              style={{ color: colors.textSecondary }}
            >
              Track your progress for today
            </Text>
          </TouchableOpacity>
        </View>

        <View className="mb-20" />
      </ScrollView>
    );
  };

  const renderSelectedDateDetails = () => {
    if (!selectedDate) return null;

    const dateEntries = getEntriesForDate(selectedDate);
    const dateString = selectedDate.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });

    return (
      <ScrollView className="px-6 py-6" showsVerticalScrollIndicator={false}>
        <View className="mb-6">
          <Text
            className="text-2xl font-bold mb-2"
            style={{ color: colors.text }}
          >
            {selectedDate.toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
            })}
          </Text>
          <Text className="text-base" style={{ color: colors.textSecondary }}>
            {selectedDate.toLocaleDateString("en-US", {
              weekday: "long",
              year: "numeric",
            })}
          </Text>
        </View>

        {dateEntries.length === 0 ? (
          <View className="py-16 items-center">
            <View
              className="w-16 h-16 rounded-full items-center justify-center mb-4"
              style={{ backgroundColor: colors.textMuted + "20" }}
            >
              <Calendar size={28} color={colors.textMuted} />
            </View>
            <Text
              className="text-lg font-medium mb-2"
              style={{ color: colors.text }}
            >
              No entries yet
            </Text>
            <Text
              className="text-base text-center"
              style={{ color: colors.textSecondary }}
            >
              Add your first entry for this date
            </Text>
          </View>
        ) : (
          <View className="flex-row flex-wrap justify-between">
            {dateEntries.map((entry) => {
              const kpi = kpis.find((k) => k.id === entry.kpiId);
              if (!kpi) return null;

              const IconComponent = kpi.icon;

              return (
                <View key={entry.id} className="w-[48%] mb-4">
                  <View
                    className="rounded-2xl p-5 border"
                    style={{
                      backgroundColor: colors.cardBackground,
                      borderColor: colors.border + "20",
                    }}
                  >
                    <View className="flex-row justify-between items-start mb-3">
                      <View className="flex-1">
                        <Text
                          className="text-sm font-medium mb-1"
                          style={{ color: colors.textSecondary }}
                        >
                          {kpi.name}
                        </Text>
                        <Text
                          className="text-2xl font-bold"
                          style={{ color: colors.text }}
                        >
                          {entry.value.toString()}
                        </Text>
                        <Text
                          className="text-xs font-medium"
                          style={{ color: colors.textMuted }}
                        >
                          {kpi.unit}
                        </Text>
                      </View>
                      <View
                        className="w-10 h-10 rounded-full items-center justify-center"
                        style={{ backgroundColor: kpi.color + "15" }}
                      >
                        <IconComponent size={20} color={kpi.color} />
                      </View>
                    </View>
                  </View>
                </View>
              );
            })}
          </View>
        )}
      </ScrollView>
    );
  };

  return (
    <SafeAreaView
      className="flex-1"
      style={{ backgroundColor: colors.background }}
    >
      {/* Header */}
      <View
        className="flex-row items-center justify-between px-6 py-4 border-b"
        style={{ borderBottomColor: colors.border + "20" }}
      >
        <TouchableOpacity
          onPress={() => router.back()}
          className="w-10 h-10 rounded-full items-center justify-center"
          style={{ backgroundColor: colors.cardBackground }}
        >
          <ArrowLeft size={20} color={colors.text} />
        </TouchableOpacity>

        <View className="flex-1 items-center">
          <Text className="text-xl font-bold" style={{ color: colors.text }}>
            Health Tracking
          </Text>
        </View>

        <TouchableOpacity
          onPress={() =>
            setViewMode(viewMode === "overview" ? "calendar" : "overview")
          }
          className="w-10 h-10 rounded-full items-center justify-center"
          style={{ backgroundColor: colors.cardBackground }}
        >
          {viewMode === "overview" ? (
            <Calendar size={20} color={colors.text} />
          ) : (
            <Target size={20} color={colors.text} />
          )}
        </TouchableOpacity>
      </View>

      {/* Content */}
      {viewMode === "overview" ? (
        renderKPIOverview()
      ) : (
        <View className="flex-1">
          <CalendarView
            selectedDate={selectedDate}
            onDateSelect={setSelectedDate}
          />
          {renderSelectedDateDetails()}
        </View>
      )}

      {/* Add Entry Modal */}
      <Modal
        visible={showAddEntry}
        animationType="slide"
        presentationStyle="pageSheet"
      >
        <SafeAreaView
          className="flex-1"
          style={{ backgroundColor: colors.background }}
        >
          <View
            className="flex-row items-center justify-between px-6 py-4 border-b"
            style={{ borderBottomColor: colors.border + "20" }}
          >
            <TouchableOpacity
              onPress={() => setShowAddEntry(false)}
              className="px-4 py-2 rounded-full"
              style={{ backgroundColor: colors.cardBackground }}
            >
              <Text
                className="text-base font-medium"
                style={{ color: colors.text }}
              >
                Cancel
              </Text>
            </TouchableOpacity>

            <Text className="text-xl font-bold" style={{ color: colors.text }}>
              Add Entry
            </Text>

            <TouchableOpacity
              onPress={handleAddEntry}
              className="px-4 py-2 rounded-full"
              style={{ backgroundColor: colors.primary }}
            >
              <Text
                className="text-base font-semibold"
                style={{ color: colors.background }}
              >
                Save
              </Text>
            </TouchableOpacity>
          </View>

          <ScrollView
            className="flex-1 px-6 py-6"
            showsVerticalScrollIndicator={false}
          >
            <View className="mb-8">
              <Text
                className="text-lg font-semibold mb-2"
                style={{ color: colors.text }}
              >
                Today's Metrics
              </Text>
              <Text
                className="text-base"
                style={{ color: colors.textSecondary }}
              >
                Enter values for your health metrics. Leave blank to skip any
                metric.
              </Text>
            </View>

            {kpis.map((kpi, index) => {
              const IconComponent = kpi.icon;

              return (
                <View
                  key={kpi.id}
                  className={`mb-6 ${index === kpis.length - 1 ? "mb-8" : ""}`}
                >
                  <View
                    className="rounded-2xl p-5 border"
                    style={{
                      backgroundColor: colors.cardBackground,
                      borderColor: colors.border + "20",
                    }}
                  >
                    <View className="flex-row items-center mb-4">
                      <View
                        className="w-12 h-12 rounded-full items-center justify-center mr-4"
                        style={{ backgroundColor: kpi.color + "15" }}
                      >
                        <IconComponent size={24} color={kpi.color} />
                      </View>
                      <View className="flex-1">
                        <Text
                          className="text-lg font-semibold mb-1"
                          style={{ color: colors.text }}
                        >
                          {kpi.name}
                        </Text>
                        {kpi.target && (
                          <Text
                            className="text-sm"
                            style={{ color: colors.textSecondary }}
                          >
                            Target: {kpi.target} {kpi.unit}
                          </Text>
                        )}
                      </View>
                    </View>

                    <TextInput
                      className="border-2 rounded-xl px-4 py-4 text-lg font-medium"
                      style={{
                        borderColor: newEntryValues[kpi.id]
                          ? kpi.color + "40"
                          : colors.border + "30",
                        backgroundColor: colors.background,
                        color: colors.text,
                      }}
                      placeholder={`Enter ${kpi.name.toLowerCase()}`}
                      placeholderTextColor={colors.textMuted}
                      value={newEntryValues[kpi.id] || ""}
                      onChangeText={(text) =>
                        setNewEntryValues((prev) => ({
                          ...prev,
                          [kpi.id]: text,
                        }))
                      }
                      keyboardType="numeric"
                      returnKeyType="next"
                    />

                    <View className="flex-row items-center justify-between mt-3">
                      <Text
                        className="text-sm font-medium"
                        style={{ color: colors.textMuted }}
                      >
                        Unit: {kpi.unit}
                      </Text>
                      {newEntryValues[kpi.id] && (
                        <View className="flex-row items-center">
                          <View
                            className="w-2 h-2 rounded-full mr-2"
                            style={{ backgroundColor: kpi.color }}
                          />
                          <Text
                            className="text-sm font-medium"
                            style={{ color: kpi.color }}
                          >
                            Ready to save
                          </Text>
                        </View>
                      )}
                    </View>
                  </View>
                </View>
              );
            })}
          </ScrollView>
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
}
