import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { RingChart } from "@/components/common/Charts"
import { Text } from "@/components/common/Text"
import { MEAL_ON_TARGET_RATIO } from "@/constants/meal-status"
import { formatNumber } from "@/utils/numbers/format-number"
import { pickProgress } from "@/utils/nutrition/pick-progress"
import { useCalorieBudget } from "./context"
import { Stat } from "./Stat"

type Props = {
  loggedMealsCount: number
  mealsCount: number
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
  },
  stats: {
    flex: 1,
  },
})

export const Summary = ({ loggedMealsCount, mealsCount }: Props) => {
  const {
    theme: { colors, spacing },
  } = useUnistyles()
  const { progress } = useCalorieBudget()
  const budget = colors.diet.budget

  const calories = pickProgress(progress, "calories")
  const target = calories?.target ?? 0
  const consumed = calories?.consumed ?? 0
  const remaining = target - consumed
  const isOver = remaining < 0
  const isOnTarget =
    !isOver && target > 0 && consumed >= target * MEAL_ON_TARGET_RATIO
  const ringColor = isOver
    ? budget.over
    : isOnTarget
      ? budget.onTarget
      : budget.ring
  const remainingLabel = isOver ? "kcal acima" : "kcal restantes"

  return (
    <View
      accessible
      accessibilityLabel={`${formatNumber(Math.abs(remaining))} ${remainingLabel}. Meta de ${formatNumber(target)}, consumidas ${formatNumber(consumed)}. ${loggedMealsCount} de ${mealsCount} refeições registradas`}
      style={[styles.container, { gap: spacing[5] }]}
    >
      <RingChart
        progress={target > 0 ? consumed / target : 0}
        color={ringColor}
      >
        <Text
          variant="value"
          color={isOver ? colors.palette.warningInk : budget.value}
        >
          {formatNumber(Math.abs(remaining))}
        </Text>
        <Text variant="caption" color={budget.label}>
          {remainingLabel}
        </Text>
      </RingChart>

      <View style={[styles.stats, { gap: spacing[2] }]}>
        <Stat
          isFirst
          label="Meta do dia"
          value={`${formatNumber(target)} kcal`}
        />
        <Stat label="Consumido" value={`${formatNumber(consumed)} kcal`} />
        <Stat
          label="Refeições"
          value={`${loggedMealsCount} de ${mealsCount}`}
        />
      </View>
    </View>
  )
}
