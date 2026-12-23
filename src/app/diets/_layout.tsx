import { Stack } from "expo-router"

export default function DietsLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="new/index" />
      <Stack.Screen name="edit/index" />
      <Stack.Screen name="history/index" />
      <Stack.Screen name="[id]/index" />
      <Stack.Screen name="add-food/index" />
      <Stack.Screen name="scanner/index" />
    </Stack>
  )
}
