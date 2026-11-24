import { Timer } from "lucide-react-native"
import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { ProgressTrack } from "@/components/common/Progress"
import { Text } from "@/components/common/Text"
import { fonts, sizes, spacing } from "@/constants/theme"
import { WORKOUT_EXECUTION_COPY } from "@/copies/screens/workout-execution"
import { useRestCountdown } from "@/hooks/use-rest-countdown"
import { useWorkoutSession as useWorkoutSessionStore } from "@/stores/workout-session"
import { formatTimerFromSeconds } from "@/utils/dates/format-timer-from-seconds"
import { findNextPendingSet } from "@/utils/workouts/sessions/find-next-pending-set"
import { getSetLabels } from "@/utils/workouts/sessions/get-set-labels"
import { useWorkoutSession } from "./context"
import { RestPill } from "./RestPill"

const { rest: COPY } = WORKOUT_EXECUTION_COPY

const EXTRA_REST_IN_SECONDS = 15
const TIMER_FONT_SIZE = 20
const PANEL_RADIUS = 18
const TRACK_HEIGHT = 4

export const RestBar = () => {
  const {
    theme: { colors },
  } = useUnistyles()
  const { session, exerciseIndex, setTypeOptions } = useWorkoutSession()
  const countdown = useRestCountdown()
  const extendRest = useWorkoutSessionStore(({ actions }) => actions.extendRest)
  const finishRest = useWorkoutSessionStore(({ actions }) => actions.finishRest)

  if (!countdown) return null

  const restPanel = colors.workout.run.restPanel
  const nextPendingSet = findNextPendingSet(session, exerciseIndex)
  const nextLabel = nextPendingSet
    ? getSetLabels(nextPendingSet.exercise.sets, setTypeOptions)[
        nextPendingSet.setIndex
      ]
    : undefined

  return (
    <View style={[styles.panel, { backgroundColor: restPanel.background }]}>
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
          onPress={() => extendRest(EXTRA_REST_IN_SECONDS)}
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

const styles = StyleSheet.create({
  panel: {
    gap: spacing[2],
    paddingVertical: spacing[2.5],
    paddingLeft: spacing[3.5],
    paddingRight: spacing[3],
    borderRadius: PANEL_RADIUS,
    overflow: "hidden",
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
})
