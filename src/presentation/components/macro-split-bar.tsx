import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import type { MacroGrams } from "@/application/adapters/nutrition"
import {
  getMacroCalorieShares,
  type MacroKey,
} from "@/application/adapters/nutrition"
import {
  DEFAULT_HEIGHT,
  SEGMENT_GAP,
} from "@/presentation/constants/macro-split-bar"
import { MACRO_LABELS } from "@/presentation/constants/nutrients"
import { radii } from "@/shared/theme"

interface MacroSplitBarProps {
  macroGrams: MacroGrams
  height?: number
}

export function MacroSplitBar({
  macroGrams,
  height = DEFAULT_HEIGHT,
}: MacroSplitBarProps) {
  const {
    theme: { colors },
  } = useUnistyles()
  const { macros } = colors.progress
  const segmentColors: Record<MacroKey, string> = {
    proteins: macros.protein,
    carbohydrates: macros.carbs,
    fats: macros.fat,
  }
  const visibleShares = getMacroCalorieShares(macroGrams).filter(macro => {
    return macro.share > 0
  })
  const accessibilityLabel = visibleShares
    .map(macro => {
      return `${MACRO_LABELS[macro.macroKey]} ${Math.round(macro.share * 100)}%`
    })
    .join(", ")

  return (
    <View
      accessible
      accessibilityRole="image"
      accessibilityLabel={accessibilityLabel}
      style={[styles.bar, { height }]}
    >
      {visibleShares.map(macro => {
        return (
          <View
            key={macro.macroKey}
            style={{
              flex: macro.share,
              backgroundColor: segmentColors[macro.macroKey],
            }}
          />
        )
      })}
    </View>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    bar: {
      flexDirection: "row",
      gap: SEGMENT_GAP,
      borderRadius: radii.full,
      overflow: "hidden",
      backgroundColor: theme.colors.progress.track,
    },
  }
})
