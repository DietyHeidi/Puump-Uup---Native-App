import { Stack } from "expo-router";

export default function OnboardingLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="index" />
      <Stack.Screen name="info" />
      <Stack.Screen name="age" />
      <Stack.Screen name="goals" />
      <Stack.Screen name="preferences" />
    </Stack>
  );
}
