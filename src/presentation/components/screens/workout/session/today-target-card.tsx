import { ChevronDown } from "lucide-react-native"
import { useState } from "react"
import { Pressable, View } from "react-native"
import Animated, {
  FadeIn,
  FadeOut,
  LinearTransition,
} from "react-native-reanimated"
import { useUnistyles } from "react-native-unistyles"
import { fromKilograms } from "@/application/adapters/units"
import { type ExercisePerformance } from "@/application/adapters/workout"
import { formatDaysAgo } from "@/application/helpers/dates/format-days-ago"
import { formatDecimal } from "@/application/helpers/numbers/format-decimal"
import { formatProgressionTarget } from "@/application/helpers/workouts/progression/format-progression-target"
import { formatWorkingSetsSummary } from "@/application/helpers/workouts/sessions/format-working-sets-summary"
import { useUnitSystem } from "@/application/hooks/use-unit-system"
import { ROTATE_TRANSITION } from "@/presentation/constants/workout/session/today-target-card"
import { WORKOUT_EXECUTION_COPY } from "@/presentation/copies/screens/workout-execution"
import { useWorkoutSession } from "@/presentation/hooks/components/use-workout-session"
import { Delta } from "@/shared/components/delta"
import { Text } from "@/shared/components/text"
import { useReduceMotion } from "@/shared/hooks/use-reduce-motion"
import { Steps } from "./steps"
import { styles } from "./styles"

const { target: COPY } = WORKOUT_EXECUTION_COPY

function getTopWeight(sets: ExercisePerformance["sets"]) {
  return Math.max(
    0,
    ...sets.map(workoutSet => {
      return workoutSet.weightInKg ?? 0
    }),
  )
}

function getTopReps(sets: ExercisePerformance["sets"]) {
  return Math.max(
    0,
    ...sets.map(workoutSet => {
      return workoutSet.reps ?? 0
    }),
  )
}

export function TodayTargetCard() {
  const {
    theme: { colors, radii, sizes, spacing },
  } = useUnistyles()
  const reduceMotion = useReduceMotion()
  const { exercise, progression, recentPerformances, setTypeOptions } =
    useWorkoutSession()
  const { unitSystem, units } = useUnitSystem()
  const [isExpanded, setIsExpanded] = useState(false)

  if (!progression) {
    return null
  }

  const workingTypeIds = setTypeOptions
    .filter(option => {
      return option.category === "working"
    })
    .map(option => {
      return option.id
    })
  const performances = recentPerformances.map(performance => {
    const workingSets = performance.sets.filter(workoutSet => {
      return workingTypeIds.includes(workoutSet.typeId)
    })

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
    pastPerformances.some(performance => {
      return getTopWeight(performance.sets) > 0
    })
  const stepValues = usesWeight
    ? [
        ...pastPerformances.map(performance => {
          return getTopWeight(performance.sets)
        }),
        targetWeightInKg ?? 0,
      ]
    : [
        ...pastPerformances.map(performance => {
          return getTopReps(performance.sets)
        }),
        progression.target.reps,
      ]

  return (
    <Animated.View
      layout={LinearTransition.duration(reduceMotion ? 0 : 220)}
      style={{
        borderRadius: radii.tile,
        backgroundColor: colors.surface.card,
        overflow: "hidden",
      }}
    >
      <Pressable
        onPress={() => {
          setIsExpanded(currentValue => {
            return !currentValue
          })
        }}
        accessibilityRole="button"
        accessibilityState={{ expanded: isExpanded }}
        accessibilityLabel={COPY.describeLabel(
          headline,
          weightDifference
            ? COPY.describeDifference(weightDifference, units.weight)
            : null,
        )}
        accessibilityHint={isExpanded ? COPY.collapseHint : COPY.expandHint}
        style={({ pressed }) => {
          return [
            styles.summary,
            {
              gap: spacing[3],
              minHeight: sizes.minTouch + spacing[2],
              paddingLeft: spacing[3.5],
              paddingRight: spacing[2.5],
              paddingVertical: spacing[2.5],
              backgroundColor: pressed
                ? colors.panel.link.pressed
                : "transparent",
            },
          ]
        }}
      >
        <Steps
          key={exercise.workoutExerciseId}
          values={stepValues}
          shouldAnimate={!reduceMotion}
        />

        <View style={[styles.flex, { gap: spacing[0.5] }]}>
          <Text variant="caption" tone="muted">
            {COPY.title}
          </Text>

          <View style={[styles.headline, { gap: spacing[2] }]}>
            <Text
              variant="bodyStrong"
              numberOfLines={1}
              style={[styles.shrink, styles.tabular]}
            >
              {headline}
            </Text>

            {weightDifference !== 0 && (
              <Delta
                formatDecimal={formatDecimal}
                value={weightDifference}
                unit={units.weight}
                tone={weightDifference > 0 ? "success" : "neutral"}
              />
            )}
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

      {isExpanded && (
        <Animated.View
          entering={FadeIn.duration(reduceMotion ? 0 : 180)}
          exiting={FadeOut.duration(reduceMotion ? 0 : 120)}
          style={{
            gap: spacing[3],
            paddingHorizontal: spacing[3.5],
            paddingBottom: spacing[3.5],
          }}
        >
          {!!progression.variationName && <Text variant="label">{target}</Text>}

          <Text variant="sm" tone="muted">
            {progression.description}
          </Text>

          {performances.length > 0 ? (
            <View style={{ gap: spacing[1.5] }}>
              {performances.map(performance => {
                return (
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
                )
              })}
            </View>
          ) : (
            <Text variant="caption" tone="muted">
              {COPY.firstTime}
            </Text>
          )}
        </Animated.View>
      )}
    </Animated.View>
  )
}
