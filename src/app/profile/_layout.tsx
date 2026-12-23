import { Stack } from "expo-router"

export default function ProfileLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="preferences/index" />
      <Stack.Screen name="preferences/[section]/index" />
      <Stack.Screen name="subscription/index" />
      <Stack.Screen name="settings/index" />
      <Stack.Screen name="change-password/index" />
      <Stack.Screen name="health/index" />
      <Stack.Screen name="precision/index" />
      <Stack.Screen name="target/index" />
    </Stack>
  )
}
