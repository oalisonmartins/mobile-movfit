import { Check, Flag, X } from "lucide-react-native"
import { Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { findRecentExercisePerformances } from "@/application/adapters/workout"
import { compareExercisePerformance } from "@/application/helpers/workouts/sessions/compare-exercise-performance"
import type {
  PerformanceComparison,
  PerformanceTrend,
} from "@/application/helpers/workouts/sessions/compare-exercise-performance/types"
import { formatWorkingSetsSummary } from "@/application/helpers/workouts/sessions/format-working-sets-summary"
import { useUnitSystem } from "@/application/hooks/use-unit-system"
import { useWorkoutSession as useWorkoutSessionStore } from "@/application/stores/workout-session"
import {
  CURRENT_BORDER_WIDTH,
  INDEX_RADIUS,
  INDEX_SIZE,
  TITLE_FONT_SIZE,
} from "@/presentation/constants/workout/session/session-exercises-sheet"
import { WORKOUT_EXECUTION_COPY } from "@/presentation/copies/screens/workout-execution"
import { useWorkoutSession } from "@/presentation/hooks/components/use-workout-session"
import { useWorkoutHistory } from "@/presentation/hooks/use-workout-history"
import { BottomSheet } from "@/shared/components/bottom-sheet"
import { Button, IconButton } from "@/shared/components/button"
import { SortableList } from "@/shared/components/sortable-list"
import { Text } from "@/shared/components/text"
import type { WorkoutSessionExercise } from "@/shared/contracts/workout"
import { fonts, sizes, spacing } from "@/shared/theme"

const { exercises: COPY, footer: FOOTER_COPY } = WORKOUT_EXECUTION_COPY

interface ExerciseOverview {
  comparison: PerformanceComparison | undefined
  lastSummary: string | undefined
}

interface SessionExercisesSheetProps {
  onFinish: () => void
}

export function SessionExercisesSheet({
  onFinish,
}: SessionExercisesSheetProps) {
  const {
    theme: { colors },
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
  const goToExercise = useWorkoutSessionStore(({ actions }) => {
    return actions.goToExercise
  })
  const moveExercise = useWorkoutSessionStore(({ actions }) => {
    return actions.moveExercise
  })

  const exerciseColors = colors.workout.exercise
  const workingTypeIds = setTypeOptions
    .filter(option => {
      return option.category === "working"
    })
    .map(option => {
      return option.id
    })
  const trendColors: Record<PerformanceTrend, string> = {
    up: colors.tones.success.ink,
    same: colors.text.muted,
    down: colors.text.secondary,
  }

  function getOverview(exercise: WorkoutSessionExercise): ExerciseOverview {
    const previousSets =
      findRecentExercisePerformances({ sessions, exercise, limit: 1 }).at(0)
        ?.sets ?? []
    const previousWorkingSets = previousSets.filter(workoutSet => {
      return workingTypeIds.includes(workoutSet.typeId)
    })
    const comparableSets =
      previousWorkingSets.length > 0 ? previousWorkingSets : previousSets
    const completedWorkingSets = exercise.sets.filter(workoutSet => {
      return (
        workoutSet.completedAt !== null &&
        workingTypeIds.includes(workoutSet.typeId)
      )
    })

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
      if (overview.comparison) {
        counts[overview.comparison.trend] += 1
      }
      return counts
    },
    { up: 0, same: 0, down: 0 },
  )
  const hasComparisons =
    trendCounts.up + trendCounts.same + trendCounts.down > 0
  const set = colors.workout.run.set

  return (
    <BottomSheet
      isVisible={isExerciseListOpen}
      onClose={closeExerciseList}
      hasCloseButton={false}
    >
      <View style={styles.header}>
        <View style={styles.texts}>
          <Text accessibilityRole="header" style={styles.title}>
            {COPY.describeTitle(session.name, session.exercises.length)}
          </Text>

          <Text variant="sm" tone="muted">
            {COPY.description}
          </Text>
        </View>

        <IconButton
          icon={X}
          tone="track"
          size={sizes.button.sm}
          iconColor={colors.text.primary}
          accessibilityLabel={COPY.close}
          onPress={closeExerciseList}
        />
      </View>

      {hasComparisons && (
        <View style={styles.comparison}>
          <Text variant="caption" tone="muted" style={styles.comparisonLabel}>
            {COPY.comparedTo}
          </Text>

          <Text
            variant="caption"
            color={trendColors.up}
            style={styles.comparisonValue}
          >
            {COPY.describeAbove(trendCounts.up)}
          </Text>

          <Text
            variant="caption"
            color={trendColors.same}
            style={styles.comparisonValue}
          >
            {COPY.describeSame(trendCounts.same)}
          </Text>

          <Text
            variant="caption"
            color={trendColors.down}
            style={styles.comparisonValue}
          >
            {COPY.describeBelow(trendCounts.down)}
          </Text>
        </View>
      )}

      <SortableList.Root
        onReorder={(from, to) => {
          moveExercise({ from, to })
        }}
      >
        {session.exercises.map((exercise, index) => {
          const completedSetsCount = exercise.sets.filter(workoutSet => {
            return workoutSet.completedAt !== null
          }).length
          const isDone =
            exercise.sets.length > 0 &&
            completedSetsCount === exercise.sets.length
          const isCurrent = index === exerciseIndex
          const { comparison, lastSummary } = overviews[index] ?? {
            comparison: undefined,
            lastSummary: undefined,
          }
          const meta = [
            COPY.describeSets(completedSetsCount, exercise.sets.length),
            isCurrent ? COPY.now : null,
            !comparison && lastSummary
              ? COPY.describeBefore(lastSummary)
              : null,
            !lastSummary ? COPY.firstTime : null,
          ]
            .filter(item => {
              return item !== null
            })
            .join(" · ")

          return (
            <SortableList.Item key={exercise.workoutExerciseId} index={index}>
              <SortableList.Surface
                liftedStyle={{
                  backgroundColor: set.liftedBackground,
                  borderColor: set.liftedBorder,
                }}
                style={[
                  styles.row,
                  styles.item,
                  {
                    borderTopColor:
                      index === 0 ? "transparent" : colors.surface.divider,
                    backgroundColor: colors.sheet.background,
                  },
                ]}
              >
                <SortableList.Handle
                  accessibilityLabel={COPY.describeReorder(exercise.name)}
                />

                <Pressable
                  onPress={() => {
                    goToExercise(index)
                    closeExerciseList()
                  }}
                  accessibilityRole="button"
                  accessibilityState={{ selected: isCurrent }}
                  accessibilityLabel={COPY.describeLabel(
                    exercise.name,
                    completedSetsCount,
                    exercise.sets.length,
                    comparison
                      ? `${comparison.label}, ${COPY.trends[comparison.trend]}`
                      : null,
                  )}
                  style={({ pressed }) => {
                    return [
                      styles.row,
                      styles.pressable,
                      pressed && styles.pressed,
                    ]
                  }}
                >
                  <View
                    style={[
                      styles.index,
                      isDone && {
                        backgroundColor:
                          colors.workout.run.setDone.checkBackground,
                      },
                      isCurrent &&
                        !isDone && {
                          backgroundColor: colors.tones.brand.soft,
                          borderWidth: CURRENT_BORDER_WIDTH,
                          borderColor: set.currentBorder,
                        },
                      !isDone &&
                        !isCurrent && {
                          backgroundColor: colors.tones.neutral.soft,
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
                        color={
                          isCurrent ? colors.text.brand : colors.text.secondary
                        }
                        style={styles.indexText}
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

                  {!!comparison && (
                    <Text
                      variant="sm"
                      color={trendColors[comparison.trend]}
                      style={styles.trend}
                    >
                      {comparison.label}
                    </Text>
                  )}
                </Pressable>
              </SortableList.Surface>
            </SortableList.Item>
          )
        })}
      </SortableList.Root>

      <Button
        label={FOOTER_COPY.finish}
        icon={Flag}
        size="lg"
        isFullWidth
        onPress={() => {
          closeExerciseList()
          onFinish()
        }}
      />
    </BottomSheet>
  )
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[3],
    paddingHorizontal: spacing[1],
  },
  title: {
    fontFamily: fonts.extrabold,
    fontSize: TITLE_FONT_SIZE,
    lineHeight: TITLE_FONT_SIZE + spacing[1],
  },
  comparison: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing[2],
    paddingHorizontal: spacing[1],
  },
  comparisonLabel: {
    fontFamily: fonts.semibold,
  },
  comparisonValue: {
    fontFamily: fonts.bold,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  item: {
    gap: spacing[1],
    paddingVertical: spacing[2],
    paddingRight: spacing[2],
    borderTopWidth: 1,
  },
  pressable: {
    flex: 1,
    gap: spacing[3],
  },
  pressed: {
    opacity: 0.7,
  },
  index: {
    width: INDEX_SIZE,
    height: INDEX_SIZE,
    borderRadius: INDEX_RADIUS,
    alignItems: "center",
    justifyContent: "center",
  },
  indexText: {
    fontFamily: fonts.extrabold,
  },
  texts: {
    flex: 1,
  },
  trend: {
    fontFamily: fonts.extrabold,
    fontVariant: ["tabular-nums"],
  },
})
