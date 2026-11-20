import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import type { WorkoutExercise } from "@/types/workout"

type Props = {
  exercise: WorkoutExercise
  index: number
  first?: boolean
}

export const ExerciseListItem = ({ exercise, index, first }: Props) => {
  const {
    theme: { colors, spacing, radii },
  } = useUnistyles()
  const e = colors.workout.exercise
  return (
    <View
      accessible
      accessibilityLabel={`${exercise.name}: ${exercise.targetSets} séries, descanso de ${exercise.restTimeInSeconds} segundos`}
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
          {exercise.targetSets} {exercise.targetSets === 1 ? "série" : "séries"}{" "}
          · descanso {exercise.restTimeInSeconds}s
        </Text>
      </View>
    </View>
  )
}
