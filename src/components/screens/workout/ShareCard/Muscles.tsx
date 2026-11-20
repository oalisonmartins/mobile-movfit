import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { MuscleRadar } from "@/components/common/Charts"
import { Text } from "@/components/common/Text"
import type { RadarAxis, RadarAxisExercise } from "@/types/training-volume"
import { useShareCard } from "./context"

const RADAR_SIZE = 180
const COMPACT_RADAR_SIZE = 376
const SETS_COLUMN_WIDTH = 20

type Props = {
  axes: RadarAxis[]
  exercises?: RadarAxisExercise[]
}

export const Muscles = ({ axes, exercises }: Props) => {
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
        showValues={false}
        palette={radarPalette}
        isInteractive={false}
      />
      {hasExercises ? (
        <View style={[styles.list, { gap: spacing[1.5] }]}>
          {exercises.map(exercise => (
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
          ))}
        </View>
      ) : null}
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
