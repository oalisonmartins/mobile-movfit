import { StyleSheet, View } from "react-native"
import { Text } from "@/components/common/Text"
import { fonts, spacing } from "@/constants/theme"

const CALORIES_FONT_SIZE = 40
const CALORIES_LINE_HEIGHT = 44
const CALORIES_LETTER_SPACING = -1.2
const GOAL_FONT_SIZE = 18

type Goal = {
  key: string
  value: string
  label: string
  color: string
}

type Props = {
  calories: string
  caloriesUnit: string
  goals: Goal[]
  hint: string
}

export const GoalsSummary = ({
  calories,
  caloriesUnit,
  goals,
  hint,
}: Props) => (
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
      {goals.map(goal => (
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
      ))}
    </View>
    <Text variant="caption" tone="muted">
      {hint}
    </Text>
  </View>
)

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
