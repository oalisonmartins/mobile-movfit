import { ChevronDown } from "lucide-react-native"
import { useState } from "react"
import { Pressable, View } from "react-native"
import Animated, {
  FadeIn,
  FadeOut,
  LinearTransition,
} from "react-native-reanimated"
import { useUnistyles } from "react-native-unistyles"
import { Delta } from "@/components/common/Delta"
import { Text } from "@/components/common/Text"
import { useReduceMotion } from "@/hooks/use-reduce-motion"
import { useUnitSystem } from "@/hooks/use-unit-system"
import { formatDaysAgo } from "@/utils/dates/format-days-ago"
import { fromKilograms } from "@/utils/units/from-kilograms"
import { formatProgressionTarget } from "@/utils/workouts/progression/format-progression-target"
import { type ExercisePerformance } from "@/utils/workouts/sessions/find-recent-exercise-performances"
import { formatWorkingSetsSummary } from "@/utils/workouts/sessions/format-working-sets-summary"
import { useWorkoutSession } from "./context"
import { Steps } from "./Steps"
import { styles } from "./styles"

const ROTATE_TRANSITION = {
  transitionProperty: "transform",
  transitionDuration: "200ms",
} as const

const getTopWeight = (sets: ExercisePerformance["sets"]) =>
  Math.max(0, ...sets.map(workoutSet => workoutSet.weightInKg ?? 0))

const getTopReps = (sets: ExercisePerformance["sets"]) =>
  Math.max(0, ...sets.map(workoutSet => workoutSet.reps ?? 0))

export const Progression = () => {
  const {
    theme: { colors, radii, sizes, spacing },
  } = useUnistyles()
  const reduceMotion = useReduceMotion()
  const { exercise, progression, recentPerformances, setTypeOptions } =
    useWorkoutSession()
  const { unitSystem, units } = useUnitSystem()
  const [isExpanded, setIsExpanded] = useState(false)

  if (!progression) return null

  const workingTypeIds = setTypeOptions
    .filter(option => option.category === "working")
    .map(option => option.id)
  const performances = recentPerformances.map(performance => {
    const workingSets = performance.sets.filter(workoutSet =>
      workingTypeIds.includes(workoutSet.typeId),
    )

    return {
      ...performance,
      sets: workingSets.length > 0 ? workingSets : performance.sets,
    }
  })
  const lastPerformance = performances.at(0)
  const lastTopWeightInKg = getTopWeight(lastPerformance?.sets ?? [])
  const targetWeightInKg = progression.target.weightInKg
  const weightDifference =
    targetWeightInKg !== null && lastTopWeightInKg > 0
      ? fromKilograms(targetWeightInKg - lastTopWeightInKg, unitSystem)
      : 0
  const target = formatProgressionTarget({
    target: progression.target,
    isBodyweight: exercise.isBodyweight,
    unitSystem,
  })
  const headline = progression.variationName ?? target
  const pastPerformances = performances.slice().reverse()
  const usesWeight =
    (targetWeightInKg ?? 0) > 0 ||
    pastPerformances.some(performance => getTopWeight(performance.sets) > 0)
  const stepValues = usesWeight
    ? [
        ...pastPerformances.map(performance => getTopWeight(performance.sets)),
        targetWeightInKg ?? 0,
      ]
    : [
        ...pastPerformances.map(performance => getTopReps(performance.sets)),
        progression.target.reps,
      ]

  return (
    <Animated.View
      layout={LinearTransition.duration(reduceMotion ? 0 : 220)}
      style={{
        borderRadius: radii.field,
        borderWidth: 1,
        borderColor: colors.surface.border,
        backgroundColor: colors.panel.background,
        overflow: "hidden",
      }}
    >
      <Pressable
        onPress={() => setIsExpanded(currentValue => !currentValue)}
        accessibilityRole="button"
        accessibilityState={{ expanded: isExpanded }}
        accessibilityLabel={`Meta de hoje: ${headline}${
          weightDifference
            ? `, ${weightDifference > 0 ? "mais" : "menos"} ${Math.abs(weightDifference)} ${units.weight}`
            : ""
        }`}
        accessibilityHint={
          isExpanded
            ? "Toque para recolher"
            : "Toque para ver o motivo e as últimas sessões"
        }
        style={({ pressed }) => [
          styles.summary,
          {
            gap: spacing[3],
            minHeight: sizes.minTouch + spacing[2],
            paddingHorizontal: spacing[3.5],
            paddingVertical: spacing[2],
            backgroundColor: pressed
              ? colors.panel.link.pressed
              : "transparent",
          },
        ]}
      >
        <Steps
          key={exercise.workoutExerciseId}
          values={stepValues}
          shouldAnimate={!reduceMotion}
        />

        <View style={[styles.flex, { gap: spacing[0.5] }]}>
          <Text variant="caption" tone="muted">
            Meta de hoje
          </Text>
          <View style={[styles.headline, { gap: spacing[2] }]}>
            <Text
              variant="bodyStrong"
              numberOfLines={1}
              style={[styles.shrink, styles.tabular]}
            >
              {headline}
            </Text>
            {weightDifference !== 0 ? (
              <Delta
                value={weightDifference}
                unit={units.weight}
                tone={weightDifference > 0 ? "success" : "neutral"}
              />
            ) : null}
          </View>
        </View>

        <Animated.View
          style={[
            { transform: [{ rotate: isExpanded ? "180deg" : "0deg" }] },
            ROTATE_TRANSITION,
          ]}
        >
          <ChevronDown size={sizes.icon.md} color={colors.text.muted} />
        </Animated.View>
      </Pressable>

      {isExpanded ? (
        <Animated.View
          entering={FadeIn.duration(reduceMotion ? 0 : 180)}
          exiting={FadeOut.duration(reduceMotion ? 0 : 120)}
          style={{
            gap: spacing[3],
            paddingHorizontal: spacing[3.5],
            paddingBottom: spacing[3.5],
          }}
        >
          {progression.variationName ? (
            <Text variant="label">{target}</Text>
          ) : null}
          <Text variant="sm" tone="muted">
            {progression.description}
          </Text>

          {performances.length > 0 ? (
            <View style={{ gap: spacing[1.5] }}>
              {performances.map(performance => (
                <View
                  key={performance.performedAt}
                  style={[styles.historyRow, { gap: spacing[3] }]}
                >
                  <Text variant="caption" tone="muted">
                    {formatDaysAgo(performance.performedAt)}
                  </Text>
                  <Text
                    variant="captionStrong"
                    tone="secondary"
                    style={[styles.historyValue, styles.tabular]}
                  >
                    {formatWorkingSetsSummary({
                      sets: performance.sets,
                      isBodyweight: exercise.isBodyweight,
                      unitSystem,
                    })}
                  </Text>
                </View>
              ))}
            </View>
          ) : (
            <Text variant="caption" tone="muted">
              Primeira vez neste exercício.
            </Text>
          )}
        </Animated.View>
      ) : null}
    </Animated.View>
  )
}
