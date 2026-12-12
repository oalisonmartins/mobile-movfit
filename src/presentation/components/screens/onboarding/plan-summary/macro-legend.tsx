import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { MACRO_KEYS, type MacroKey } from "@/constants/nutrients"
import { DOT_SIZE } from "@/constants/onboarding/plan-summary"
import { radii, spacing } from "@/constants/theme"
import { Text } from "@/presentation/components/shared/text"
import { ONBOARDING_SUMMARY_COPY } from "@/presentation/copies/screens/onboarding"
import { formatNumber } from "@/utils/numbers/format-number"
import type { MacroGrams } from "@/utils/nutrition/get-macro-calorie-shares/types"

interface MacroLegendProps {
  macroGrams: MacroGrams
}

export const MacroLegend = ({ macroGrams }: MacroLegendProps) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const { macros } = colors.progress
  const dotColors: Record<MacroKey, string> = {
    proteins: macros.protein,
    carbohydrates: macros.carbs,
    fats: macros.fat,
  }

  return (
    <View style={styles.container}>
      {MACRO_KEYS.map(macroKey => (
        <View key={macroKey} style={styles.item}>
          <View
            style={[styles.dot, { backgroundColor: dotColors[macroKey] }]}
          />

          <Text variant="caption" tone="secondary">
            {ONBOARDING_SUMMARY_COPY.macroShort[macroKey]}{" "}
            <Text variant="captionStrong">
              {`${formatNumber(macroGrams[macroKey])} g`}
            </Text>
          </Text>
        </View>
      ))}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing[3],
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[1],
  },
  dot: {
    width: DOT_SIZE,
    height: DOT_SIZE,
    borderRadius: radii.full,
  },
})
