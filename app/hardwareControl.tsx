import {
  View,
  Text,
  TouchableOpacity,
  Alert,
  ScrollView,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import * as Haptics from "expo-haptics";
import {
  ChevronLeft,
  Timer,
  Gauge,
  Play,
  Pause,
  Square,
  RotateCcw,
  Plus,
  Minus,
  Zap,
  Target,
  Mountain,
} from "lucide-react-native";
import { useRouter } from "expo-router";
import { useTheme } from "@/contexts/ThemeContext";
import React, { useState, useEffect, useRef } from "react";
import { deferUntilInteractionComplete } from "@/utils/performance";

interface ControlCardProps {
  title: string;
  value: string;
  unit: string;
  onValueChange: (value: string) => void;
  icon: React.ReactNode;
  min?: number;
  max?: number;
  step?: number;
}

interface TrainingPlan {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  contractionTime: string;
  releaseTime: string;
  pressure: string;
  duration: string;
  color: string;
}

const TRAINING_PLANS: TrainingPlan[] = [
  {
    id: "beginner",
    name: "Beginner",
    description: "Gentle introduction to training",
    icon: <Target size={24} color="white" />,
    contractionTime: "5",
    releaseTime: "3",
    pressure: "1.5",
    duration: "10",
    color: "#4ade80",
  },
  {
    id: "intermediate",
    name: "Intermediate",
    description: "Balanced workout for regular users",
    icon: <Zap size={24} color="white" />,
    contractionTime: "8",
    releaseTime: "5",
    pressure: "2.5",
    duration: "15",
    color: "#3b82f6",
  },
  {
    id: "advanced",
    name: "Advanced",
    description: "Intensive training for experts",
    icon: <Mountain size={24} color="white" />,
    contractionTime: "12",
    releaseTime: "8",
    pressure: "4.0",
    duration: "20",
    color: "#ef4444",
  },
];

function ControlCard({
  title,
  value,
  unit,
  onValueChange,
  icon,
  min = 0,
  max = 999,
  step = 1,
}: ControlCardProps) {
  const { colors } = useTheme();

  const handleIncrement = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    const currentValue = parseFloat(value);
    const newValue = Math.min(currentValue + step, max);
    onValueChange(newValue.toString());
  };

  const handleDecrement = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    const currentValue = parseFloat(value);
    const newValue = Math.max(currentValue - step, min);
    onValueChange(newValue.toString());
  };

  return (
    <View
      className="rounded-xl p-4 mb-4"
      style={{ backgroundColor: colors.cardBackground }}
    >
      <View className="items-center mb-4">
        <Text className="text-base font-bold" style={{ color: colors.text }}>
          {title}
        </Text>
      </View>

      <View className="flex-row items-center justify-between">
        {/* Decrement Button */}
        <TouchableOpacity
          className="w-12 h-12 rounded-full items-center justify-center"
          style={{
            backgroundColor: colors.background,
            borderWidth: 2,
            borderColor: colors.border,
          }}
          onPress={handleDecrement}
          disabled={parseFloat(value) <= min}
        >
          <Minus
            size={20}
            color={parseFloat(value) <= min ? colors.textMuted : colors.text}
          />
        </TouchableOpacity>

        {/* Value Display */}
        <View className="flex-1 items-center mx-4">
          <Text
            className="text-3xl font-bold"
            style={{ color: colors.primary }}
          >
            {value}
          </Text>
          <Text
            className="text-sm mt-1"
            style={{ color: colors.textSecondary }}
          >
            {unit}
          </Text>
        </View>

        {/* Increment Button */}
        <TouchableOpacity
          className="w-12 h-12 rounded-full items-center justify-center"
          style={{
            backgroundColor: colors.background,
            borderWidth: 2,
            borderColor: colors.border,
          }}
          onPress={handleIncrement}
          disabled={parseFloat(value) >= max}
        >
          <Plus
            size={20}
            color={parseFloat(value) >= max ? colors.textMuted : colors.text}
          />
        </TouchableOpacity>
      </View>

      {/* Min/Max Range Display */}
      <View className="flex-row justify-between mt-3 px-2">
        <Text className="text-xs" style={{ color: colors.textMuted }}>
          Min: {min}
        </Text>
        <Text className="text-xs" style={{ color: colors.textMuted }}>
          Max: {max}
        </Text>
      </View>
    </View>
  );
}

export default function HardwareControl() {
  const router = useRouter();
  const { colors, theme } = useTheme();
  const [contractionTime, setContractionTime] = useState("8");
  const [releaseTime, setReleaseTime] = useState("5");
  const [pressure, setPressure] = useState("2.5");
  const [exerciseTimer, setExerciseTimer] = useState("0");
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Calculate cycle time (contraction + release)
  const cycleTime = parseInt(contractionTime) + parseInt(releaseTime);
  const totalExerciseTime = parseInt(exerciseTimer) * 60; // Convert minutes to seconds
  const totalCycles = Math.floor(totalExerciseTime / cycleTime);

  useEffect(() => {
    if (isTimerRunning && currentTime > 0) {
      intervalRef.current = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev <= 1) {
            setIsTimerRunning(false);
            Alert.alert(
              "Exercise Complete!",
              "Your workout session has ended.",
            );
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isTimerRunning, currentTime]);

  const applyTrainingPlan = (plan: TrainingPlan) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setContractionTime(plan.contractionTime);
    setReleaseTime(plan.releaseTime);
    setPressure(plan.pressure);
    setExerciseTimer(plan.duration);
    setSelectedPlan(plan.id);
  };

  const startTimer = () => {
    if (parseInt(exerciseTimer) === 0) {
      Alert.alert("Set Timer", "Please set an exercise timer first.");
      return;
    }
    setCurrentTime(totalExerciseTime);
    setIsTimerRunning(true);
  };

  const quickStart = (plan: TrainingPlan) => {
    applyTrainingPlan(plan);
    // Small delay to allow state to update
    setTimeout(() => {
      const planTotalTime = parseInt(plan.duration) * 60;
      setCurrentTime(planTotalTime);
      setIsTimerRunning(true);
    }, 100);
  };

  const pauseTimer = () => {
    setIsTimerRunning(false);
  };

  const resetTimer = () => {
    setIsTimerRunning(false);
    setCurrentTime(0);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const getCurrentPhase = () => {
    if (!isTimerRunning || currentTime === 0) return "Ready";
    const elapsedTime = totalExerciseTime - currentTime;
    const currentCycleTime = elapsedTime % cycleTime;
    if (currentCycleTime < parseInt(contractionTime)) {
      return "Contraction";
    } else {
      return "Release";
    }
  };

  const getPhaseTimeRemaining = () => {
    if (!isTimerRunning || currentTime === 0) return 0;
    const elapsedTime = totalExerciseTime - currentTime;
    const currentCycleTime = elapsedTime % cycleTime;
    if (currentCycleTime < parseInt(contractionTime)) {
      return parseInt(contractionTime) - currentCycleTime;
    } else {
      return cycleTime - currentCycleTime;
    }
  };

  return (
    <SafeAreaView
      className="flex-1"
      style={{ backgroundColor: colors.background }}
    >
      <StatusBar style={theme === "dark" ? "light" : "dark"} />

      {/* Custom Header */}
      <View className="flex-row items-center px-4 mt-6 mb-6">
        <TouchableOpacity
          className="w-10 h-10 rounded-full items-center justify-center mr-4"
          style={{ backgroundColor: colors.cardBackground }}
          onPress={() => {
            console.log("Back button pressed");
            router.push("/dashboard");
          }}
          activeOpacity={0.7}
        >
          <ChevronLeft size={20} color={colors.text} />
        </TouchableOpacity>
        <Text className="text-xl font-bold" style={{ color: colors.text }}>
          Hardware Control
        </Text>
      </View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="px-4">
          {/* Exercise Timer Display */}
          <View
            className="rounded-xl p-6 mb-6 items-center"
            style={{ backgroundColor: colors.cardBackground }}
          >
            <Text
              className="text-lg font-bold mb-2"
              style={{ color: colors.text }}
            >
              Exercise Timer
            </Text>
            <Text
              className="text-4xl font-bold mb-2"
              style={{ color: colors.primary }}
            >
              {formatTime(currentTime)}
            </Text>
            <Text
              className="text-base mb-4"
              style={{ color: colors.textSecondary }}
            >
              Phase: {getCurrentPhase()}
              {isTimerRunning && (
                <Text> ({getPhaseTimeRemaining()}s remaining)</Text>
              )}
            </Text>

            {/* Timer Controls */}
            <View className="flex-row" style={{ gap: 12 }}>
              <TouchableOpacity
                className="flex-row items-center px-6 py-3 rounded-xl border"
                style={{
                  backgroundColor: colors.cardBackground,
                  borderColor: colors.border,
                }}
                onPress={resetTimer}
              >
                <RotateCcw size={20} color={colors.text} />
                <Text className="ml-2 font-bold" style={{ color: colors.text }}>
                  Reset
                </Text>
              </TouchableOpacity>
              {!isTimerRunning ? (
                <TouchableOpacity
                  className="flex-row items-center px-6 py-3 rounded-xl"
                  style={{ backgroundColor: colors.primary }}
                  onPress={startTimer}
                >
                  <Play size={20} color={colors.background} />
                  <Text
                    className="ml-2 font-bold"
                    style={{ color: colors.background }}
                  >
                    Start
                  </Text>
                </TouchableOpacity>
              ) : (
                <TouchableOpacity
                  className="flex-row items-center px-6 py-3 rounded-xl"
                  style={{ backgroundColor: "#ff6b6b" }}
                  onPress={pauseTimer}
                >
                  <Pause size={20} color="white" />
                  <Text className="ml-2 font-bold text-white">Pause</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>

          {/* Control Cards */}
          <ControlCard
            title="Contraction Time"
            value={contractionTime}
            unit="seconds"
            onValueChange={setContractionTime}
            icon={<Timer size={20} color={colors.background} />}
            min={1}
            max={60}
            step={1}
          />

          <ControlCard
            title="Release Time"
            value={releaseTime}
            unit="seconds"
            onValueChange={setReleaseTime}
            icon={<Timer size={20} color={colors.background} />}
            min={1}
            max={60}
            step={1}
          />

          <ControlCard
            title="Pressure"
            value={pressure}
            unit="bar"
            onValueChange={setPressure}
            icon={<Gauge size={20} color={colors.background} />}
            min={1.0}
            max={8.0}
            step={0.1}
          />

          <ControlCard
            title="Exercise Duration"
            value={exerciseTimer}
            unit="minutes"
            onValueChange={setExerciseTimer}
            icon={<Timer size={20} color={colors.background} />}
            min={1}
            max={120}
            step={1}
          />

          {/* Exercise Info */}
          <View
            className="rounded-xl p-4 mt-4 mb-8"
            style={{ backgroundColor: colors.cardBackground }}
          >
            <Text
              className="text-base font-bold mb-2"
              style={{ color: colors.text }}
            >
              Exercise Summary
            </Text>
            <Text className="text-sm" style={{ color: colors.textSecondary }}>
              Cycle Time: {cycleTime} seconds
            </Text>
            <Text className="text-sm" style={{ color: colors.textSecondary }}>
              Total Cycles: {totalCycles}
            </Text>
            <Text className="text-sm" style={{ color: colors.textSecondary }}>
              Total Duration: {exerciseTimer} minutes
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
