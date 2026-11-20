import { CircleCheck, X } from "lucide-react-native"
import { Pressable, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Button } from "@/components/common/Button"
import { Text } from "@/components/common/Text"
import { useUnitSystem } from "@/hooks/use-unit-system"
import { useWorkoutHistory } from "@/hooks/use-workout-history"
import { useWorkoutSessionStore } from "@/stores/workout"
import { findNextPendingSet } from "@/utils/workouts/sessions/find-next-pending-set"
import { findPreviousExercise } from "@/utils/workouts/sessions/find-previous-exercise"
import { formatSetPerformance } from "@/utils/workouts/sessions/format-set-performance"
import { getSetLabels } from "@/utils/workouts/sessions/get-set-labels"
import { useWorkoutSession } from "./context"

const EXTRA_REST_IN_SECONDS = 30

type Props = {
  onFinish: () => void
}

export const RestPrompt = ({ onFinish }: Props) => {
  const {
    theme: { radii, sizes, spacing, colors },
  } = useUnistyles()
  const { session, exerciseIndex, setTypeOptions } = useWorkoutSession()
  const { unitSystem } = useUnitSystem()
  const sessions = useWorkoutHistory()
  const isVisible = useWorkoutSessionStore(state => state.isRestPromptVisible)
  const goToNextSet = useWorkoutSessionStore(state => state.goToNextSet)
  const startRest = useWorkoutSessionStore(state => state.startRest)
  const dismissRestPrompt = useWorkoutSessionStore(
    state => state.dismissRestPrompt,
  )

  if (!isVisible) return null

  const restPanel = colors.workout.run.restPanel
  const nextPendingSet = findNextPendingSet(session, exerciseIndex)
  const nextLabel = nextPendingSet
    ? getSetLabels(nextPendingSet.exercise.sets, setTypeOptions)[
        nextPendingSet.setIndex
      ]
    : undefined
  const previousSet = nextPendingSet
    ? findPreviousExercise({ sessions, exercise: nextPendingSet.exercise })
        ?.sets[nextPendingSet.setIndex]
    : undefined
  const target = previousSet
    ? formatSetPerformance({
        ...previousSet,
        isBodyweight: nextPendingSet?.exercise.isBodyweight ?? false,
        unitSystem,
      })
    : null

  return (
    <View
      accessibilityLiveRegion="polite"
      style={[
        styles.container,
        {
          gap: spacing[2.5],
          padding: spacing[3],
          borderRadius: radii.card,
          backgroundColor: restPanel.background,
        },
      ]}
    >
      <View style={[styles.row, { gap: spacing[2] }]}>
        <CircleCheck size={sizes.icon.md} color={restPanel.title} />
        <View style={styles.texts}>
          <Text variant="bodyStrong" color={restPanel.title}>
            Descanso concluído
          </Text>
          <Text variant="caption" color={restPanel.text} numberOfLines={2}>
            {nextPendingSet
              ? `Próxima: série ${nextLabel} · ${nextPendingSet.exercise.name}${target ? ` · última vez ${target}` : ""}`
              : "Todas as séries foram concluídas"}
          </Text>
        </View>
        <Pressable
          onPress={dismissRestPrompt}
          accessibilityRole="button"
          accessibilityLabel="Fechar aviso de descanso"
          hitSlop={spacing[2]}
        >
          <X size={sizes.icon.sm} color={restPanel.text} />
        </Pressable>
      </View>

      <View style={[styles.row, { gap: spacing[2] }]}>
        {nextPendingSet ? (
          <>
            <Button
              label={`+${EXTRA_REST_IN_SECONDS}s`}
              variant="outline"
              size="sm"
              onPress={() => startRest(EXTRA_REST_IN_SECONDS)}
            />
            <Button
              label="Ir para a próxima série"
              size="sm"
              onPress={goToNextSet}
              style={styles.primary}
            />
          </>
        ) : (
          <Button
            label="Concluir treino"
            size="sm"
            onPress={onFinish}
            style={styles.primary}
          />
        )}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    overflow: "hidden",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  texts: {
    flex: 1,
  },
  primary: {
    flex: 1,
  },
})
