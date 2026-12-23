import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import {
  CALORIES_FONT_SIZE,
  CALORIES_LETTER_SPACING,
  CALORIES_LINE_HEIGHT,
  GOAL_FONT_SIZE,
} from "@/presentation/constants/preferences/goals-summary"
import { Text } from "@/shared/components/text"
import { fonts, spacing } from "@/shared/theme"

type Goal = {
  key: string
  value: string
  label: string
  color: string
}

interface GoalsSummaryProps {
  calories: string
  caloriesUnit: string
  goals: Goal[]
  hint: string
}

export function GoalsSummary({
  calories,
  caloriesUnit,
  goals,
  hint,
}: GoalsSummaryProps) {
  return (
    <View style={styles.container}>
      <View
        accessible
        accessibilityLabel={`${calories} ${caloriesUnit}`}
        style={styles.calories}
      >
        <Text style={styles.caloriesValue}>{calories}</Text>

        <Text variant="bodyLg" tone="secondary">
          {caloriesUnit}
        </Text>
      </View>

      <View style={styles.goals}>
        {goals.map(goal => {
          return (
            <View
              key={goal.key}
              accessible
              accessibilityLabel={`${goal.label}: ${goal.value}`}
              style={styles.goal}
            >
              <Text style={[styles.goalValue, { color: goal.color }]}>
                {goal.value}
              </Text>

              <Text variant="caption" tone="muted">
                {goal.label}
              </Text>
            </View>
          )
        })}
      </View>

      <Text variant="caption" tone="muted">
        {hint}
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    gap: spacing[2.5],
  },
  calories: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: spacing[2],
  },
  caloriesValue: {
    fontFamily: fonts.extrabold,
    fontSize: CALORIES_FONT_SIZE,
    lineHeight: CALORIES_LINE_HEIGHT,
    letterSpacing: CALORIES_LETTER_SPACING,
    fontVariant: ["tabular-nums"],
  },
  goals: {
    flexDirection: "row",
    gap: spacing[2],
  },
  goal: {
    flex: 1,
    gap: spacing[0.5],
  },
  goalValue: {
    fontFamily: fonts.extrabold,
    fontSize: GOAL_FONT_SIZE,
    fontVariant: ["tabular-nums"],
  },
})
