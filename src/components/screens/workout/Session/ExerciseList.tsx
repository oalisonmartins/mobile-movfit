import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Flag,
  type LucideIcon,
  Minus,
} from "lucide-react-native"
import { Pressable, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { BottomSheet } from "@/components/common/BottomSheet"
import { Button } from "@/components/common/Button"
import { SortableList } from "@/components/common/SortableList"
import { Text } from "@/components/common/Text"
import { useUnitSystem } from "@/hooks/use-unit-system"
import { useWorkoutHistory } from "@/hooks/use-workout-history"
import { useWorkoutSessionStore } from "@/stores/workout"
import type { WorkoutSessionExercise } from "@/types/workout-session"
import {
  compareExercisePerformance,
  type PerformanceComparison,
  type PerformanceTrend,
} from "@/utils/workouts/sessions/compare-exercise-performance"
import { findRecentExercisePerformances } from "@/utils/workouts/sessions/find-recent-exercise-performances"
import { formatWorkingSetsSummary } from "@/utils/workouts/sessions/format-working-sets-summary"
import { useWorkoutSession } from "./context"

const INDEX_SIZE = 28

const TREND_ICONS: Record<PerformanceTrend, LucideIcon> = {
  up: ArrowUpRight,
  same: Minus,
  down: ArrowDownRight,
}

const TREND_LABELS: Record<PerformanceTrend, string> = {
  up: "acima da última vez",
  same: "igual à última vez",
  down: "abaixo da última vez",
}

interface ExerciseOverview {
  comparison: PerformanceComparison | undefined
  lastSummary: string | undefined
}

type Props = {
  onFinish: () => void
}

export const ExerciseList = ({ onFinish }: Props) => {
  const {
    theme: { colors, radii, sizes, spacing },
  } = useUnistyles()
  const {
    session,
    exerciseIndex,
    isExerciseListOpen,
    closeExerciseList,
    setTypeOptions,
  } = useWorkoutSession()
  const { unitSystem } = useUnitSystem()
  const sessions = useWorkoutHistory()
  const goToExercise = useWorkoutSessionStore(state => state.goToExercise)
  const moveExercise = useWorkoutSessionStore(state => state.moveExercise)

  const exerciseColors = colors.workout.exercise
  const workingTypeIds = setTypeOptions
    .filter(option => option.category === "working")
    .map(option => option.id)
  const trendColors: Record<PerformanceTrend, string> = {
    up: colors.tones.success.ink,
    same: colors.text.muted,
    down: colors.text.secondary,
  }

  const getOverview = (exercise: WorkoutSessionExercise): ExerciseOverview => {
    const previousSets =
      findRecentExercisePerformances({ sessions, exercise, limit: 1 }).at(0)
        ?.sets ?? []
    const previousWorkingSets = previousSets.filter(workoutSet =>
      workingTypeIds.includes(workoutSet.typeId),
    )
    const comparableSets =
      previousWorkingSets.length > 0 ? previousWorkingSets : previousSets
    const completedWorkingSets = exercise.sets.filter(
      workoutSet =>
        workoutSet.completedAt !== null &&
        workingTypeIds.includes(workoutSet.typeId),
    )

    return {
      comparison: compareExercisePerformance({
        currentSets: completedWorkingSets,
        previousSets: comparableSets,
        unitSystem,
      }),
      lastSummary:
        comparableSets.length > 0
          ? formatWorkingSetsSummary({
              sets: comparableSets,
              isBodyweight: exercise.isBodyweight,
              unitSystem,
            })
          : undefined,
    }
  }

  const overviews = session.exercises.map(getOverview)
  const trendCounts = overviews.reduce<Record<PerformanceTrend, number>>(
    (counts, overview) => {
      if (overview.comparison) counts[overview.comparison.trend] += 1
      return counts
    },
    { up: 0, same: 0, down: 0 },
  )
  const hasComparisons =
    trendCounts.up + trendCounts.same + trendCounts.down > 0
  const description = hasComparisons
    ? `Em relação à última vez: ${trendCounts.up} acima · ${trendCounts.same} ${trendCounts.same === 1 ? "igual" : "iguais"} · ${trendCounts.down} abaixo`
    : "Toque para ir até um exercício ou arraste para mudar a ordem"

  return (
    <BottomSheet
      visible={isExerciseListOpen}
      onClose={closeExerciseList}
      title="Exercícios do treino"
      description={description}
    >
      <SortableList.Root onReorder={(from, to) => moveExercise({ from, to })}>
        {session.exercises.map((exercise, index) => {
          const completedSetsCount = exercise.sets.filter(
            workoutSet => workoutSet.completedAt !== null,
          ).length
          const isDone =
            exercise.sets.length > 0 &&
            completedSetsCount === exercise.sets.length
          const isCurrent = index === exerciseIndex
          const { comparison, lastSummary } = overviews[index] ?? {
            comparison: undefined,
            lastSummary: undefined,
          }
          const TrendIcon = comparison
            ? TREND_ICONS[comparison.trend]
            : undefined
          const meta = [
            `${completedSetsCount}/${exercise.sets.length} séries`,
            isCurrent ? "agora" : null,
            !comparison && lastSummary ? `antes ${lastSummary}` : null,
            !lastSummary ? "primeira vez" : null,
          ]
            .filter(item => item !== null)
            .join(" · ")

          return (
            <SortableList.Item key={exercise.workoutExerciseId} index={index}>
              <View
                style={[
                  styles.row,
                  {
                    gap: spacing[2],
                    paddingVertical: spacing[2],
                    borderTopWidth: index === 0 ? 0 : 1,
                    borderTopColor: colors.surface.divider,
                    backgroundColor: colors.sheet.background,
                  },
                ]}
              >
                <SortableList.Handle
                  accessibilityLabel={`Reordenar ${exercise.name}`}
                />
                <Pressable
                  onPress={() => {
                    goToExercise(index)
                    closeExerciseList()
                  }}
                  accessibilityRole="button"
                  accessibilityState={{ selected: isCurrent }}
                  accessibilityLabel={`${exercise.name}, ${completedSetsCount} de ${exercise.sets.length} séries concluídas${
                    comparison
                      ? `, ${comparison.label}, ${TREND_LABELS[comparison.trend]}`
                      : ""
                  }`}
                  style={({ pressed }) => [
                    styles.row,
                    styles.pressable,
                    { gap: spacing[3], opacity: pressed ? 0.7 : 1 },
                  ]}
                >
                  <View
                    style={[
                      styles.index,
                      {
                        borderRadius: radii.md,
                        backgroundColor: isDone
                          ? colors.workout.run.setDone.checkBackground
                          : isCurrent
                            ? colors.workout.day.selectedBackground
                            : exerciseColors.indexBackground,
                      },
                    ]}
                  >
                    {isDone ? (
                      <Check
                        size={sizes.icon.sm}
                        color={colors.workout.run.setDone.check}
                        strokeWidth={3}
                      />
                    ) : (
                      <Text
                        variant="label"
                        color={
                          isCurrent
                            ? colors.workout.day.selectedText
                            : exerciseColors.indexText
                        }
                      >
                        {index + 1}
                      </Text>
                    )}
                  </View>
                  <View style={styles.texts}>
                    <Text
                      variant="bodyStrong"
                      color={exerciseColors.name}
                      numberOfLines={1}
                    >
                      {exercise.name}
                    </Text>
                    <Text
                      variant="caption"
                      color={exerciseColors.meta}
                      numberOfLines={1}
                    >
                      {meta}
                    </Text>
                  </View>
                  {comparison && TrendIcon ? (
                    <View style={[styles.row, { gap: spacing[0.5] }]}>
                      <TrendIcon
                        size={sizes.icon.xs}
                        color={trendColors[comparison.trend]}
                        strokeWidth={2.6}
                      />
                      <Text
                        variant="label"
                        color={trendColors[comparison.trend]}
                        style={styles.tabular}
                      >
                        {comparison.label}
                      </Text>
                    </View>
                  ) : null}
                </Pressable>
              </View>
            </SortableList.Item>
          )
        })}
      </SortableList.Root>

      <Button
        label="Concluir treino"
        icon={Flag}
        fullWidth
        onPress={() => {
          closeExerciseList()
          onFinish()
        }}
      />
    </BottomSheet>
  )
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  pressable: {
    flex: 1,
  },
  index: {
    width: INDEX_SIZE,
    height: INDEX_SIZE,
    alignItems: "center",
    justifyContent: "center",
  },
  texts: {
    flex: 1,
  },
  tabular: {
    fontVariant: ["tabular-nums"],
  },
})
