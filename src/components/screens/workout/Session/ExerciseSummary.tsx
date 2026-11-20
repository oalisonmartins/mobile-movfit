import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import { useWorkoutSession } from "./context"

export const ExerciseSummary = () => {
  const {
    theme: { spacing },
  } = useUnistyles()
  const { exercise } = useWorkoutSession()

  return (
    <View style={{ gap: spacing[1] }}>
      <Text variant="pageTitle" accessibilityRole="header">
        {exercise.name}
      </Text>
      <Text tone="muted">
        {exercise.sets.length} {exercise.sets.length === 1 ? "série" : "séries"}{" "}
        · descanso {exercise.restTimeInSeconds} s
      </Text>
    </View>
  )
}
