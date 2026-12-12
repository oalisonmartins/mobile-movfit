import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { LABEL_WIDTH, VALUE_WIDTH } from "@/constants/workout/set-pips"
import { WEEKLY_SETS_RANGE } from "@/constants/workout-volume"
import { Text } from "@/presentation/components/shared/text"
import { Bar } from "./bar"
import type { SetPipsVariant } from "./types"

interface RowProps {
  label: string
  variant: SetPipsVariant
  done: number
  planned?: number
  gained?: number
  isPlannedOnly?: boolean
}

const pluralSets = (count: number) => (count === 1 ? "série" : "séries")

export const Row = ({
  label,
  variant,
  done,
  planned = 0,
  gained = 0,
  isPlannedOnly = false,
}: RowProps) => {
  const {
    theme: { colors, spacing },
  } = useUnistyles()
  const isGoal = variant === "goal"
  const isGoalMet = isGoal && !isPlannedOnly && done >= WEEKLY_SETS_RANGE.min
  const goal = `meta ${WEEKLY_SETS_RANGE.min}`

  const accessibilityLabel = !isGoal
    ? `${label}: ${done} ${pluralSets(done)}`
    : isPlannedOnly
      ? `${label}: ${planned} ${pluralSets(planned)} planejadas, ${goal}`
      : `${label}: ${done} de ${planned} ${pluralSets(planned)} planejadas, ${goal}${isGoalMet ? ", meta batida" : ""}${gained > 0 ? `, ${gained} neste treino` : ""}`

  return (
    <View
      accessible
      accessibilityLabel={accessibilityLabel}
      style={[styles.container, { gap: spacing[2] }]}
    >
      <Text
        variant="caption"
        color={colors.text.secondary}
        numberOfLines={1}
        style={styles.label}
      >
        {label}
      </Text>

      <Bar
        variant={variant}
        done={isPlannedOnly ? 0 : done}
        planned={planned}
        gained={gained}
      />

      <Text variant="captionStrong" style={styles.value}>
        {!isGoal ? (
          done
        ) : isPlannedOnly ? (
          planned
        ) : isGoalMet ? (
          <Text variant="captionStrong" tone="success">
            {done} ✓
          </Text>
        ) : (
          <>
            {done}

            <Text variant="caption" tone="muted">
              /{planned}
            </Text>
          </>
        )}
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
  },
  label: {
    width: LABEL_WIDTH,
  },
  value: {
    width: VALUE_WIDTH,
    textAlign: "right",
    fontVariant: ["tabular-nums"],
  },
})
