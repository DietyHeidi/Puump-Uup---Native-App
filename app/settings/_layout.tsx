import { Stack } from "expo-router";

export default function SettingsLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="index" />
      <Stack.Screen name="profile" />
      <Stack.Screen name="privacy" />
      <Stack.Screen name="colorCustomization" />
      <Stack.Screen name="fontCustomization" />
      <Stack.Screen name="about" />
      <Stack.Screen name="licenses" />
    </Stack>
  );
}
