import { Stack } from "expo-router"

export default function WorkoutLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="generate/index" />
      <Stack.Screen name="editor/index" />
      <Stack.Screen name="editor/day/[weekDay]/index" />
      <Stack.Screen name="editor/exercises/index" />
      <Stack.Screen name="editor/exercise/[exerciseKey]/index" />
      <Stack.Screen name="plans/index" />
      <Stack.Screen name="plans/[id]/index" />
      <Stack.Screen name="execute/index" />
      <Stack.Screen name="session/[id]/index" />
      <Stack.Screen name="session/[id]/share/index" />
      <Stack.Screen name="history/index" />
      <Stack.Screen name="day/[id]/index" />
    </Stack>
  )
}
