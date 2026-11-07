import { View } from "react-native"
import { Text } from "@/components/common/Text"
import { useTheme } from "@/contexts/theme"
import { useWorkoutSession } from "./context"

export const ExerciseSummary = () => {
  const { spacing } = useTheme()
  const { exercise } = useWorkoutSession()

  return (
    <View style={{ gap: spacing[1] }}>
      <Text variant="pageTitle" accessibilityRole="header">
        {exercise.name}
      </Text>
      <Text tone="muted">
        {exercise.sets.length} {exercise.sets.length === 1 ? "série" : "séries"} · descanso {exercise.restTimeInSeconds}{" "}
        s
      </Text>
    </View>
  )
}
