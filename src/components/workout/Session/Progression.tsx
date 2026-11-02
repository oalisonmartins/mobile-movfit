import { ChevronDown } from "lucide-react-native"
import { useEffect, useState } from "react"
import { Pressable, StyleSheet, View } from "react-native"
import Animated, {
  FadeIn,
  FadeOut,
  LinearTransition,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated"
import { Delta } from "@/components/Delta"
import { Text } from "@/components/Text"
import { useTheme } from "@/contexts/theme"
import { formatDaysAgo } from "@/utils/dates/format-days-ago"
import { formatProgressionTarget } from "@/utils/workouts/progression/format-progression-target"
import type { ExercisePerformance } from "@/utils/workouts/sessions/find-recent-exercise-performances"
import { formatWorkingSetsSummary } from "@/utils/workouts/sessions/format-working-sets-summary"
import { useWorkoutSession } from "./context"

const STEP_WIDTH = 7
const STEP_MIN_HEIGHT = 6
const STEP_MAX_HEIGHT = 24
const PAST_STEP_OPACITY = 0.45
const STEP_GROW_DURATION_IN_MS = 520

const ROTATE_TRANSITION = {
  transitionProperty: "transform",
  transitionDuration: "200ms",
} as const

interface StepsProps {
  values: number[]
  shouldAnimate: boolean
}

const toStepHeight = (value: number, values: number[]) => {
  const max = Math.max(...values)

  if (max <= 0) return STEP_MAX_HEIGHT / 2

  return Math.max(STEP_MIN_HEIGHT, (value / max) * STEP_MAX_HEIGHT)
}

const Steps = ({ values, shouldAnimate }: StepsProps) => {
  const { colors, radii, spacing } = useTheme()
  const todayHeight = toStepHeight(values.at(-1) ?? 0, values)
  const growth = useSharedValue(shouldAnimate ? 0 : 1)

  useEffect(() => {
    growth.value = shouldAnimate ? 0 : 1
    growth.value = withTiming(1, { duration: shouldAnimate ? STEP_GROW_DURATION_IN_MS : 0 })
  }, [shouldAnimate, growth])

  const todayStyle = useAnimatedStyle(() => ({ height: todayHeight * growth.value }))

  return (
    <View
      importantForAccessibility="no-hide-descendants"
      style={[styles.steps, { gap: spacing[0.5], height: STEP_MAX_HEIGHT }]}
    >
      {values.slice(0, -1).map((value, index) => (
        <View
          key={`${String(index)}-${String(value)}`}
          style={{
            width: STEP_WIDTH,
            height: toStepHeight(value, values),
            borderRadius: radii.xs,
            backgroundColor: colors.tones.neutral.dot,
            opacity: PAST_STEP_OPACITY,
          }}
        />
      ))}
      <Animated.View
        style={[{ width: STEP_WIDTH, borderRadius: radii.xs, backgroundColor: colors.tones.brand.dot }, todayStyle]}
      />
    </View>
  )
}

const getTopWeight = (sets: ExercisePerformance["sets"]) =>
  Math.max(0, ...sets.map(workoutSet => workoutSet.weightInKg ?? 0))

const getTopReps = (sets: ExercisePerformance["sets"]) => Math.max(0, ...sets.map(workoutSet => workoutSet.reps ?? 0))

export const Progression = () => {
  const { colors, radii, sizes, spacing, reduceMotion } = useTheme()
  const { exercise, progression, recentPerformances, setTypeOptions } = useWorkoutSession()
  const [isExpanded, setIsExpanded] = useState(false)

  if (!progression) return null

  const workingTypeIds = setTypeOptions.filter(option => option.category === "working").map(option => option.id)
  const performances = recentPerformances.map(performance => {
    const workingSets = performance.sets.filter(workoutSet => workingTypeIds.includes(workoutSet.typeId))

    return { ...performance, sets: workingSets.length > 0 ? workingSets : performance.sets }
  })
  const lastPerformance = performances.at(0)
  const lastTopWeightInKg = getTopWeight(lastPerformance?.sets ?? [])
  const targetWeightInKg = progression.target.weightInKg
  const weightDifference = targetWeightInKg !== null && lastTopWeightInKg > 0 ? targetWeightInKg - lastTopWeightInKg : 0
  const target = formatProgressionTarget({ target: progression.target, isBodyweight: exercise.isBodyweight })
  const headline = progression.variationName ?? target
  const pastPerformances = performances.slice().reverse()
  const usesWeight =
    (targetWeightInKg ?? 0) > 0 || pastPerformances.some(performance => getTopWeight(performance.sets) > 0)
  const stepValues = usesWeight
    ? [...pastPerformances.map(performance => getTopWeight(performance.sets)), targetWeightInKg ?? 0]
    : [...pastPerformances.map(performance => getTopReps(performance.sets)), progression.target.reps]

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
          weightDifference ? `, ${weightDifference > 0 ? "mais" : "menos"} ${Math.abs(weightDifference)} kg` : ""
        }`}
        accessibilityHint={isExpanded ? "Toque para recolher" : "Toque para ver o motivo e as últimas sessões"}
        style={({ pressed }) => [
          styles.summary,
          {
            gap: spacing[3],
            minHeight: sizes.minTouch + spacing[2],
            paddingHorizontal: spacing[3.5],
            paddingVertical: spacing[2],
            backgroundColor: pressed ? colors.panel.link.pressed : "transparent",
          },
        ]}
      >
        <Steps key={exercise.workoutExerciseId} values={stepValues} shouldAnimate={!reduceMotion} />

        <View style={[styles.flex, { gap: spacing[0.5] }]}>
          <Text variant="caption" tone="muted">
            Meta de hoje
          </Text>
          <View style={[styles.headline, { gap: spacing[2] }]}>
            <Text variant="bodyStrong" numberOfLines={1} style={[styles.shrink, styles.tabular]}>
              {headline}
            </Text>
            {weightDifference !== 0 ? (
              <Delta value={weightDifference} unit="kg" tone={weightDifference > 0 ? "success" : "neutral"} />
            ) : null}
          </View>
        </View>

        <Animated.View style={[{ transform: [{ rotate: isExpanded ? "180deg" : "0deg" }] }, ROTATE_TRANSITION]}>
          <ChevronDown size={sizes.icon.md} color={colors.text.muted} />
        </Animated.View>
      </Pressable>

      {isExpanded ? (
        <Animated.View
          entering={FadeIn.duration(reduceMotion ? 0 : 180)}
          exiting={FadeOut.duration(reduceMotion ? 0 : 120)}
          style={{ gap: spacing[3], paddingHorizontal: spacing[3.5], paddingBottom: spacing[3.5] }}
        >
          {progression.variationName ? <Text variant="label">{target}</Text> : null}
          <Text variant="sm" tone="muted">
            {progression.description}
          </Text>

          {performances.length > 0 ? (
            <View style={{ gap: spacing[1.5] }}>
              {performances.map(performance => (
                <View key={performance.performedAt} style={[styles.historyRow, { gap: spacing[3] }]}>
                  <Text variant="caption" tone="muted">
                    {formatDaysAgo(performance.performedAt)}
                  </Text>
                  <Text variant="captionStrong" tone="secondary" style={[styles.historyValue, styles.tabular]}>
                    {formatWorkingSetsSummary({ sets: performance.sets, isBodyweight: exercise.isBodyweight })}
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

const styles = StyleSheet.create({
  summary: {
    flexDirection: "row",
    alignItems: "center",
  },
  steps: {
    flexDirection: "row",
    alignItems: "flex-end",
  },
  flex: {
    flex: 1,
  },
  headline: {
    flexDirection: "row",
    alignItems: "center",
  },
  shrink: {
    flexShrink: 1,
  },
  historyRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  historyValue: {
    flexShrink: 1,
    textAlign: "right",
  },
  tabular: {
    fontVariant: ["tabular-nums"],
  },
})
