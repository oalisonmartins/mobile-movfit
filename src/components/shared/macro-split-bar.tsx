import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { DEFAULT_HEIGHT, SEGMENT_GAP } from "@/constants/macro-split-bar"
import { MACRO_LABELS, type MacroKey } from "@/constants/nutrients"
import { radii } from "@/constants/theme"
import { getMacroCalorieShares } from "@/utils/nutrition/get-macro-calorie-shares"
import type { MacroGrams } from "@/utils/nutrition/get-macro-calorie-shares/types"

interface MacroSplitBarProps {
  macroGrams: MacroGrams
  height?: number
}

export const MacroSplitBar = ({
  macroGrams,
  height = DEFAULT_HEIGHT,
}: MacroSplitBarProps) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const { macros } = colors.progress
  const segmentColors: Record<MacroKey, string> = {
    proteins: macros.protein,
    carbohydrates: macros.carbs,
    fats: macros.fat,
  }
  const visibleShares = getMacroCalorieShares(macroGrams).filter(
    macro => macro.share > 0,
  )
  const accessibilityLabel = visibleShares
    .map(
      macro =>
        `${MACRO_LABELS[macro.macroKey]} ${Math.round(macro.share * 100)}%`,
    )
    .join(", ")

  return (
    <View
      accessible
      accessibilityRole="image"
      accessibilityLabel={accessibilityLabel}
      style={[styles.bar, { height }]}
    >
      {visibleShares.map(macro => (
        <View
          key={macro.macroKey}
          style={{
            flex: macro.share,
            backgroundColor: segmentColors[macro.macroKey],
          }}
        />
      ))}
    </View>
  )
}

const styles = StyleSheet.create(theme => ({
  bar: {
    flexDirection: "row",
    gap: SEGMENT_GAP,
    borderRadius: radii.full,
    overflow: "hidden",
    backgroundColor: theme.colors.progress.track,
  },
}))
