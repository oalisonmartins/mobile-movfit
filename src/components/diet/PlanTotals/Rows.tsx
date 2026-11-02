import { View } from "react-native"
import { MACRO_KEYS, MACRO_LABELS, type MacroKey } from "@/constants/nutrients"
import { useTheme } from "@/contexts/theme"
import { pickProgress } from "@/hooks/queries/nutrition/use-nutrition-progress"
import { usePlanTotals } from "./context"
import { Row } from "./Row"

export const Rows = () => {
  const { colors, spacing } = useTheme()
  const { planned, progress } = usePlanTotals()
  const macroColors = colors.progress.macros

  const colorByMacro: Record<MacroKey, string> = {
    proteins: macroColors.protein,
    carbohydrates: macroColors.carbs,
    fats: macroColors.fat,
  }

  return (
    <View style={{ gap: spacing[3] }}>
      <Row
        isFirst
        label="Calorias"
        planned={planned.calories}
        target={pickProgress(progress, "calories")?.target ?? 0}
        unit="kcal"
        color={macroColors.calories}
      />
      {MACRO_KEYS.map(macroKey => (
        <Row
          key={macroKey}
          label={MACRO_LABELS[macroKey]}
          planned={planned[macroKey]}
          target={pickProgress(progress, macroKey)?.target ?? 0}
          unit="g"
          color={colorByMacro[macroKey]}
        />
      ))}
    </View>
  )
}
