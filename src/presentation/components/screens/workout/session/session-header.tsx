import { List, X } from "lucide-react-native"
import { View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { fonts, radii, sizes, spacing } from "@/constants/theme"
import {
  SECONDS_IN_MINUTE,
  SEGMENT_HEIGHT,
  TIMER_FONT_SIZE,
} from "@/constants/workout/session/session-header"
import { IconButton } from "@/presentation/components/shared/button"
import { Text } from "@/presentation/components/shared/text"
import { WORKOUT_EXECUTION_COPY } from "@/presentation/copies/screens/workout-execution"
import { useElapsedSeconds } from "@/presentation/hooks/use-elapsed-seconds"
import { formatTimerFromSeconds } from "@/utils/dates/format-timer-from-seconds"
import { useWorkoutSession } from "./context"

const { header: COPY } = WORKOUT_EXECUTION_COPY

interface SessionHeaderProps {
  onLeave: () => void
}

export const SessionHeader = ({ onLeave }: SessionHeaderProps) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const insets = useSafeAreaInsets()
  const { session, exerciseIndex, openExerciseList } = useWorkoutSession()
  const elapsedSeconds = useElapsedSeconds(session.startedAt)
  const progress = colors.workout.run.progress
  const doneExercisesCount = session.exercises.filter(exercise =>
    exercise.sets.every(workoutSet => workoutSet.completedAt !== null),
  ).length

  return (
    <View style={[styles.container, { paddingTop: insets.top + spacing[3] }]}>
      <IconButton
        icon={X}
        tone="ghost"
        iconSize={sizes.icon.lg}
        iconColor={colors.text.primary}
        accessibilityLabel={COPY.leave}
        onPress={onLeave}
      />

      <View
        accessible
        accessibilityRole="progressbar"
        accessibilityLabel={COPY.describeProgress(
          doneExercisesCount,
          session.exercises.length,
        )}
        style={styles.segments}
      >
        {session.exercises.map((exercise, index) => {
          const isDone = exercise.sets.every(
            workoutSet => workoutSet.completedAt !== null,
          )
          const isFilled = isDone || index === exerciseIndex

          return (
            <View
              key={exercise.workoutExerciseId}
              style={[
                styles.segment,
                { backgroundColor: isFilled ? progress.fill : progress.track },
              ]}
            />
          )
        })}
      </View>

      <Text
        tone="brand"
        accessibilityLabel={COPY.describeElapsed(
          Math.floor(elapsedSeconds / SECONDS_IN_MINUTE),
          elapsedSeconds % SECONDS_IN_MINUTE,
        )}
        style={styles.timer}
      >
        {formatTimerFromSeconds(elapsedSeconds)}
      </Text>

      <IconButton
        icon={List}
        tone="ghost"
        iconSize={sizes.icon.lg}
        iconColor={colors.text.primary}
        accessibilityLabel={COPY.exercises}
        onPress={openExerciseList}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[1],
    paddingHorizontal: spacing[2],
    paddingBottom: spacing[1],
  },
  segments: {
    flex: 1,
    flexDirection: "row",
    gap: spacing[1],
    paddingHorizontal: spacing[1],
  },
  segment: {
    flex: 1,
    height: SEGMENT_HEIGHT,
    borderRadius: radii.full,
  },
  timer: {
    paddingHorizontal: spacing[1],
    fontFamily: fonts.extrabold,
    fontSize: TIMER_FONT_SIZE,
    fontVariant: ["tabular-nums"],
  },
})
