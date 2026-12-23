import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import type { MacroGrams } from "@/application/adapters/nutrition"
import { MACRO_KEYS, type MacroKey } from "@/application/adapters/nutrition"
import { formatNumber } from "@/application/helpers/numbers/format-number"
import { DOT_SIZE } from "@/presentation/constants/onboarding/plan-summary"
import { ONBOARDING_SUMMARY_COPY } from "@/presentation/copies/screens/onboarding"
import { Text } from "@/shared/components/text"
import { radii, spacing } from "@/shared/theme"

interface MacroLegendProps {
  macroGrams: MacroGrams
}

export function MacroLegend({ macroGrams }: MacroLegendProps) {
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
      {MACRO_KEYS.map(macroKey => {
        return (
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
        )
      })}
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
