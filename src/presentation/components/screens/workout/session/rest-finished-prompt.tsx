import { CircleCheck, X } from "lucide-react-native"
import { Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  findNextPendingSet,
  findPreviousExercise,
} from "@/application/adapters/workout"
import { formatSetPerformance } from "@/application/helpers/workouts/sessions/format-set-performance"
import { useUnitSystem } from "@/application/hooks/use-unit-system"
import { useWorkoutSession as useWorkoutSessionStore } from "@/application/stores/workout-session"
import {
  CLOSE_SIZE,
  EXTRA_REST_IN_SECONDS,
  PANEL_RADIUS,
} from "@/presentation/constants/workout/session/rest-finished-prompt"
import { WORKOUT_EXECUTION_COPY } from "@/presentation/copies/screens/workout-execution"
import { getSetLabels } from "@/presentation/helpers/workouts/sessions/get-set-labels"
import { useWorkoutSession } from "@/presentation/hooks/components/use-workout-session"
import { useWorkoutHistory } from "@/presentation/hooks/use-workout-history"
import { Text } from "@/shared/components/text"
import { fonts, sizes, spacing } from "@/shared/theme"
import { RestPill } from "./rest-pill"

const { rest: COPY, footer: FOOTER_COPY } = WORKOUT_EXECUTION_COPY

interface RestFinishedPromptProps {
  onFinish: () => void
}

export function RestFinishedPrompt({ onFinish }: RestFinishedPromptProps) {
  const {
    theme: { colors },
  } = useUnistyles()
  const { session, exerciseIndex, setTypeOptions } = useWorkoutSession()
  const { unitSystem } = useUnitSystem()
  const sessions = useWorkoutHistory()
  const isVisible = useWorkoutSessionStore(({ state }) => {
    return state.isRestPromptVisible
  })
  const goToNextSet = useWorkoutSessionStore(({ actions }) => {
    return actions.goToNextSet
  })
  const startRest = useWorkoutSessionStore(({ actions }) => {
    return actions.startRest
  })
  const dismissRestPrompt = useWorkoutSessionStore(({ actions }) => {
    return actions.dismissRestPrompt
  })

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
              onPress={() => {
                startRest(EXTRA_REST_IN_SECONDS)
              }}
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

const styles = StyleSheet.create(theme => {
  return {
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
  }
})
