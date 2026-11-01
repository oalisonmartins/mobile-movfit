import { History } from "lucide-react-native"
import { StyleSheet, View } from "react-native"
import { Text } from "@/components/Text"
import { useTheme } from "@/contexts/theme"
import { formatSetPerformance } from "@/utils/workouts/sessions/format-set-performance"
import { useWorkoutSession } from "./context"

const PREVIOUS_SETS_LIMIT = 4

export const ExerciseSummary = () => {
  const { colors, sizes, spacing } = useTheme()
  const { exercise, previousExercise } = useWorkoutSession()

  const previousSummary = previousExercise?.sets
    .slice(0, PREVIOUS_SETS_LIMIT)
    .map(workoutSet => formatSetPerformance({ ...workoutSet, isBodyweight: exercise.isBodyweight }))
    .join(" · ")

  return (
    <View style={{ gap: spacing[1] }}>
      <Text variant="pageTitle" accessibilityRole="header">
        {exercise.name}
      </Text>
      <Text tone="muted">
        {exercise.sets.length} {exercise.sets.length === 1 ? "série" : "séries"} · descanso {exercise.restTimeInSeconds}
        s
      </Text>
      <View style={[styles.previous, { gap: spacing[1.5] }]}>
        <History size={sizes.icon.xs} color={colors.text.muted} />
        <Text variant="caption" tone="muted" style={styles.previousText}>
          {previousSummary ? `Última vez: ${previousSummary}` : "Primeira vez neste exercício"}
        </Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  previous: {
    flexDirection: "row",
    alignItems: "center",
  },
  previousText: {
    flex: 1,
  },
})
