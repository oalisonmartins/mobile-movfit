import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { MACRO_LABELS, type MacroKey } from "@/constants/nutrients"
import { radii } from "@/constants/theme"
import {
  getMacroCalorieShares,
  type MacroGrams,
} from "@/utils/nutrition/get-macro-calorie-shares"

const DEFAULT_HEIGHT = 6
const SEGMENT_GAP = 2

type Props = {
  macroGrams: MacroGrams
  height?: number
}

export const MacroSplitBar = ({
  macroGrams,
  height = DEFAULT_HEIGHT,
}: Props) => {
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
      style={[styles.bar, { height, backgroundColor: colors.progress.track }]}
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

const styles = StyleSheet.create({
  bar: {
    flexDirection: "row",
    gap: SEGMENT_GAP,
    borderRadius: radii.full,
    overflow: "hidden",
  },
})
