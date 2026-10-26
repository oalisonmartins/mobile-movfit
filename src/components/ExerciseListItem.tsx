import { View } from "react-native"
import { useTheme } from "@/contexts/theme"
import type { WorkoutExercise } from "@/types/workout"
import { formatRepsRange } from "@/utils/workouts/format-reps-range"
import { Text } from "./Text"

export function ExerciseListItem({
  exercise,
  index,
  first,
}: {
  exercise: WorkoutExercise
  index: number
  first?: boolean
}) {
  const { colors, spacing, radii } = useTheme()
  const e = colors.workout.exercise
  return (
    <View
      accessible
      accessibilityLabel={`${exercise.name}: ${exercise.targetSets} séries de ${formatRepsRange(exercise)} repetições, descanso de ${exercise.restTimeInSeconds} segundos`}
      style={{
        flexDirection: "row",
        alignItems: "center",
        gap: spacing[3],
        paddingVertical: spacing[2.5],
        borderTopWidth: first ? 0 : 1,
        borderTopColor: colors.surface.divider,
      }}
    >
      <View
        style={{
          width: 32,
          height: 32,
          borderRadius: radii.md,
          backgroundColor: e.indexBackground,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Text variant="label" color={e.indexText}>
          {index + 1}
        </Text>
      </View>
      <View style={{ flex: 1 }}>
        <Text variant="bodyStrong" color={e.name}>
          {exercise.name}
        </Text>
        <Text variant="caption" color={e.meta}>
          {exercise.targetSets} × {formatRepsRange(exercise)} · descanso {exercise.restTimeInSeconds}s
        </Text>
      </View>
    </View>
  )
}
