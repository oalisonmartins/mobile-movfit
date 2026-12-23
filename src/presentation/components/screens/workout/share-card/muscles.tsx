import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { MuscleRadar } from "@/presentation/components/charts/muscle-radar"
import {
  COMPACT_RADAR_SIZE,
  RADAR_SIZE,
  SETS_COLUMN_WIDTH,
} from "@/presentation/constants/workout/share-card"
import { useShareCard } from "@/presentation/hooks/components/use-share-card"
import { Text } from "@/shared/components/text"
import type { RadarAxis, RadarAxisExercise } from "@/shared/contracts/workout"

interface MusclesProps {
  axes: RadarAxis[]
  exercises?: RadarAxisExercise[]
}

export function Muscles({ axes, exercises }: MusclesProps) {
  const {
    theme: { spacing },
  } = useUnistyles()
  const { tokens, textStyle, radarPalette } = useShareCard()
  const hasExercises = exercises !== undefined

  return (
    <View
      style={[
        styles.container,
        { gap: spacing[3] },
        hasExercises ? null : styles.compact,
      ]}
    >
      <MuscleRadar
        axes={axes}
        size={hasExercises ? RADAR_SIZE : COMPACT_RADAR_SIZE}
        hasValues={false}
        palette={radarPalette}
        isInteractive={false}
      />

      {hasExercises && (
        <View style={[styles.list, { gap: spacing[1.5] }]}>
          {exercises.map(exercise => {
            return (
              <View
                key={exercise.name}
                style={[styles.exercise, { gap: spacing[2] }]}
              >
                <Text
                  variant="bodyStrong"
                  color={tokens.accent}
                  style={[styles.sets, textStyle]}
                >
                  {exercise.sets}×
                </Text>

                <Text
                  variant="label"
                  color={tokens.text}
                  numberOfLines={2}
                  style={[styles.name, textStyle]}
                >
                  {exercise.name}
                </Text>
              </View>
            )
          })}
        </View>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
  },
  compact: {
    justifyContent: "center",
  },
  list: {
    flex: 1,
  },
  exercise: {
    flexDirection: "row",
    alignItems: "baseline",
  },
  sets: {
    width: SETS_COLUMN_WIDTH,
    textAlign: "right",
    fontVariant: ["tabular-nums"],
  },
  name: {
    flex: 1,
  },
})
