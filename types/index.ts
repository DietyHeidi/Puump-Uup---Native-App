/**
 * Global type definitions for the fitness app
 */

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Workout {
  id: string;
  title: string;
  description: string;
  duration: number; // in minutes
  difficulty: "beginner" | "intermediate" | "advanced";
  category: "cardio" | "strength" | "yoga" | "flexibility";
  exercises: Exercise[];
  imageUrl?: string;
  rating: number;
  createdAt: Date;
}

export interface Exercise {
  id: string;
  name: string;
  description: string;
  duration?: number; // in seconds
  reps?: number;
  sets?: number;
  restTime?: number; // in seconds
  instructions: string[];
  imageUrl?: string;
}

export interface WorkoutSession {
  id: string;
  workoutId: string;
  userId: string;
  startTime: Date;
  endTime?: Date;
  completed: boolean;
  exercises: CompletedExercise[];
}

export interface CompletedExercise {
  exerciseId: string;
  completed: boolean;
  actualReps?: number;
  actualSets?: number;
  notes?: string;
}

export interface HealthMetric {
  id: string;
  userId: string;
  type: "weight" | "bloodPressure" | "heartRate" | "calories";
  value: number;
  unit: string;
  recordedAt: Date;
}

export interface DeviceSettings {
  contractionTime: number;
  releaseTime: number;
  pressure: number;
  exerciseDuration: number;
  isConnected: boolean;
}

export interface ThemeColors {
  background: string;
  cardBackground: string;
  text: string;
  textSecondary: string;
  textMuted: string;
  primary: string;
  border: string;
  overlay: string;
}

export type Theme = "light" | "dark";

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}
