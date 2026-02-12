import { Redirect } from "expo-router";

export default function Index() {
  // Redirect to splash screen for proper app initialization
  return <Redirect href="/splash" />;
}
