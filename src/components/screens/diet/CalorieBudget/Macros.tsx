import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { ProgressTrack } from "@/components/common/Progress"
import { Text } from "@/components/common/Text"
import { MACRO_KEYS, MACRO_LABELS, type MacroKey } from "@/constants/nutrients"
import { formatNumber } from "@/utils/numbers/format-number"
import { describeGoalGap } from "@/utils/nutrition/describe-goal-gap"
import { pickProgress } from "@/utils/nutrition/pick-progress"
import { useCalorieBudget } from "./context"

export const Macros = () => {
  const {
    theme: { colors, sizes, spacing },
  } = useUnistyles()
  const { progress } = useCalorieBudget()
  const macroColors = colors.progress.macros

  const colorByMacro: Record<MacroKey, string> = {
    proteins: macroColors.protein,
    carbohydrates: macroColors.carbs,
    fats: macroColors.fat,
  }

  return (
    <View style={[styles.container, { gap: spacing[3] }]}>
      {MACRO_KEYS.map(macroKey => {
        const item = pickProgress(progress, macroKey)
        const consumed = item?.consumed ?? 0
        const target = item?.target ?? 0
        const gap = describeGoalGap({ consumed, target, unit: "g" })

        return (
          <View
            key={macroKey}
            accessible
            accessibilityLabel={`${MACRO_LABELS[macroKey]}: ${formatNumber(consumed)} de ${formatNumber(target)} gramas. ${gap}`}
            style={[styles.macro, { gap: spacing[1] }]}
          >
            <Text variant="captionStrong" tone="secondary" numberOfLines={1}>
              {MACRO_LABELS[macroKey]}
            </Text>
            <Text variant="bodyStrong">
              {formatNumber(consumed)}
              <Text variant="caption" tone="muted">
                {` / ${formatNumber(target)} g`}
              </Text>
            </Text>
            <ProgressTrack
              value={target > 0 ? consumed / target : 0}
              color={colorByMacro[macroKey]}
              height={sizes.progress.heightSm}
            />
            <Text variant="micro" tone="muted" numberOfLines={1}>
              {gap}
            </Text>
          </View>
        )
      })}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
  },
  macro: {
    flex: 1,
  },
})
