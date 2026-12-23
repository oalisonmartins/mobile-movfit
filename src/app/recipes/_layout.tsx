import { Stack } from "expo-router"

export default function RecipesLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="[id]/index" />
      <Stack.Screen name="[id]/edit/index" />
      <Stack.Screen name="new/index" />
    </Stack>
  )
}
