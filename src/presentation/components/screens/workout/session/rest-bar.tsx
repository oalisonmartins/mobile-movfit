import { Timer } from "lucide-react-native"
import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { findNextPendingSet } from "@/application/adapters/workout"
import { useWorkoutSession as useWorkoutSessionStore } from "@/application/stores/workout-session"
import {
  EXTRA_REST_IN_SECONDS,
  PANEL_RADIUS,
  TIMER_FONT_SIZE,
  TRACK_HEIGHT,
} from "@/presentation/constants/workout/session/rest-bar"
import { WORKOUT_EXECUTION_COPY } from "@/presentation/copies/screens/workout-execution"
import { getSetLabels } from "@/presentation/helpers/workouts/sessions/get-set-labels"
import { useWorkoutSession } from "@/presentation/hooks/components/use-workout-session"
import { useRestCountdown } from "@/presentation/hooks/use-rest-countdown"
import { ProgressTrack } from "@/shared/components/progress"
import { Text } from "@/shared/components/text"
import { formatTimerFromSeconds } from "@/shared/helpers/dates/format-timer-from-seconds"
import { fonts, sizes, spacing } from "@/shared/theme"
import { RestPill } from "./rest-pill"

const { rest: COPY } = WORKOUT_EXECUTION_COPY

export function RestBar() {
  const {
    theme: { colors },
  } = useUnistyles()
  const { session, exerciseIndex, setTypeOptions } = useWorkoutSession()
  const countdown = useRestCountdown()
  const extendRest = useWorkoutSessionStore(({ actions }) => {
    return actions.extendRest
  })
  const finishRest = useWorkoutSessionStore(({ actions }) => {
    return actions.finishRest
  })

  if (!countdown) {
    return null
  }

  const restPanel = colors.workout.run.restPanel
  const nextPendingSet = findNextPendingSet(session, exerciseIndex)
  const nextLabel = nextPendingSet
    ? getSetLabels(nextPendingSet.exercise.sets, setTypeOptions)[
        nextPendingSet.setIndex
      ]
    : undefined

  return (
    <View style={styles.panel}>
      <View style={styles.row}>
        <Timer size={sizes.icon.lg} color={restPanel.text} />

        <View style={styles.texts}>
          <Text variant="micro" color={restPanel.text} style={styles.caption}>
            {nextLabel ? COPY.describeNext(nextLabel) : COPY.title}
          </Text>

          <Text
            color={restPanel.title}
            accessibilityLiveRegion="polite"
            accessibilityLabel={COPY.describeRemaining(
              countdown.remainingSeconds,
            )}
            style={styles.timer}
          >
            {formatTimerFromSeconds(countdown.remainingSeconds)}
          </Text>
        </View>

        <RestPill
          label={COPY.describeExtend(EXTRA_REST_IN_SECONDS)}
          accessibilityLabel={COPY.describeExtendLabel(EXTRA_REST_IN_SECONDS)}
          onPress={() => {
            extendRest(EXTRA_REST_IN_SECONDS)
          }}
        />

        <RestPill
          label={COPY.skip}
          accessibilityLabel={COPY.skipLabel}
          onPress={finishRest}
        />
      </View>

      <ProgressTrack
        value={countdown.progress}
        color={restPanel.fill}
        trackColor={restPanel.track}
        height={TRACK_HEIGHT}
      />
    </View>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    panel: {
      gap: spacing[2],
      paddingVertical: spacing[2.5],
      paddingLeft: spacing[3.5],
      paddingRight: spacing[3],
      borderRadius: PANEL_RADIUS,
      overflow: "hidden",
      backgroundColor: theme.colors.workout.run.restPanel.background,
    },
    row: {
      flexDirection: "row",
      alignItems: "center",
      gap: spacing[2.5],
    },
    texts: {
      flex: 1,
    },
    caption: {
      fontFamily: fonts.bold,
    },
    timer: {
      fontFamily: fonts.extrabold,
      fontSize: TIMER_FONT_SIZE,
      lineHeight: TIMER_FONT_SIZE + spacing[1],
      fontVariant: ["tabular-nums"],
    },
  }
})
