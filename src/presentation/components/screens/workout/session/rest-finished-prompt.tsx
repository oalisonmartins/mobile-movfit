import { CircleCheck, X } from "lucide-react-native"
import { Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { fonts, sizes, spacing } from "@/constants/theme"
import {
  CLOSE_SIZE,
  EXTRA_REST_IN_SECONDS,
  PANEL_RADIUS,
} from "@/constants/workout/session/rest-finished-prompt"
import { Text } from "@/presentation/components/shared/text"
import { WORKOUT_EXECUTION_COPY } from "@/presentation/copies/screens/workout-execution"
import { useUnitSystem } from "@/presentation/hooks/use-unit-system"
import { useWorkoutHistory } from "@/presentation/hooks/use-workout-history"
import { useWorkoutSession as useWorkoutSessionStore } from "@/presentation/stores/workout-session"
import { findNextPendingSet } from "@/utils/workouts/sessions/find-next-pending-set"
import { findPreviousExercise } from "@/utils/workouts/sessions/find-previous-exercise"
import { formatSetPerformance } from "@/utils/workouts/sessions/format-set-performance"
import { getSetLabels } from "@/utils/workouts/sessions/get-set-labels"
import { useWorkoutSession } from "./context"
import { RestPill } from "./rest-pill"

const { rest: COPY, footer: FOOTER_COPY } = WORKOUT_EXECUTION_COPY

interface RestFinishedPromptProps {
  onFinish: () => void
}

export const RestFinishedPrompt = ({ onFinish }: RestFinishedPromptProps) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const { session, exerciseIndex, setTypeOptions } = useWorkoutSession()
  const { unitSystem } = useUnitSystem()
  const sessions = useWorkoutHistory()
  const isVisible = useWorkoutSessionStore(
    ({ state }) => state.isRestPromptVisible,
  )
  const goToNextSet = useWorkoutSessionStore(
    ({ actions }) => actions.goToNextSet,
  )
  const startRest = useWorkoutSessionStore(({ actions }) => actions.startRest)
  const dismissRestPrompt = useWorkoutSessionStore(
    ({ actions }) => actions.dismissRestPrompt,
  )

  if (!isVisible) {
    return null
  }

  const restPanel = colors.workout.run.restPanel
  const nextPendingSet = findNextPendingSet(session, exerciseIndex)
  const nextLabel = nextPendingSet
    ? (getSetLabels(nextPendingSet.exercise.sets, setTypeOptions)[
        nextPendingSet.setIndex
      ] ?? "")
    : ""
  const previousSet = nextPendingSet
    ? findPreviousExercise({ sessions, exercise: nextPendingSet.exercise })
        ?.sets[nextPendingSet.setIndex]
    : undefined
  const lastPerformance = previousSet
    ? formatSetPerformance({
        ...previousSet,
        isBodyweight: nextPendingSet?.exercise.isBodyweight ?? false,
        unitSystem,
      })
    : null

  return (
    <View accessibilityLiveRegion="polite" style={styles.panel}>
      <View style={styles.row}>
        <CircleCheck size={sizes.icon.lg} color={restPanel.title} />

        <View style={styles.texts}>
          <Text variant="sm" color={restPanel.title} style={styles.title}>
            {COPY.done}
          </Text>

          <Text variant="caption" color={restPanel.text} numberOfLines={2}>
            {nextPendingSet
              ? COPY.describeNextSet(
                  nextLabel,
                  nextPendingSet.exercise.name,
                  lastPerformance,
                )
              : COPY.allDone}
          </Text>
        </View>

        <Pressable
          onPress={dismissRestPrompt}
          accessibilityRole="button"
          accessibilityLabel={COPY.close}
          style={styles.close}
        >
          <X size={sizes.icon.md} color={restPanel.text} />
        </Pressable>
      </View>

      <View style={styles.row}>
        {nextPendingSet ? (
          <>
            <RestPill
              label={COPY.describeExtend(EXTRA_REST_IN_SECONDS)}
              accessibilityLabel={COPY.describeExtendLabel(
                EXTRA_REST_IN_SECONDS,
              )}
              onPress={() => startRest(EXTRA_REST_IN_SECONDS)}
            />

            <RestPill label={COPY.goToNext} isFilled onPress={goToNextSet} />
          </>
        ) : (
          <RestPill label={FOOTER_COPY.finish} isFilled onPress={onFinish} />
        )}
      </View>
    </View>
  )
}

const styles = StyleSheet.create(theme => ({
  panel: {
    gap: spacing[2.5],
    padding: spacing[3],
    borderRadius: PANEL_RADIUS,
    overflow: "hidden",
    backgroundColor: theme.colors.workout.run.restPanel.background,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[2],
  },
  texts: {
    flex: 1,
  },
  title: {
    fontFamily: fonts.extrabold,
  },
  close: {
    width: CLOSE_SIZE,
    height: CLOSE_SIZE,
    alignItems: "center",
    justifyContent: "center",
  },
}))
