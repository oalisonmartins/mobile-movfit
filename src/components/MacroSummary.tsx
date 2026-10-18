import { View } from "react-native"
import { useTheme } from "@/contexts/theme"
import { NutritionProgressItem, pickProgress } from "@/hooks/queries/nutrition/use-nutrition-progress"
import { formatNumber } from "@/utils/numbers/format-number"
import { formatPercent } from "@/utils/numbers/format-percent"
import { DonutChart } from "./Charts"
import { MacroBar } from "./Progress"
import { Text } from "./Text"

// Fatores de Atwater: quantas kcal cada grama do macro fornece.
const KCAL_PER_GRAM = { proteins: 4, carbohydrates: 4, fats: 9 } as const

type MacroSummaryProps = {
  progress: NutritionProgressItem[] | undefined
}

export const MacroSummary = ({ progress }: MacroSummaryProps) => {
  const { colors, radii, spacing } = useTheme()
  const m = colors.progress.macros
  const kcal = pickProgress(progress, "calories")

  const macroKcal = (
    [
      ["proteins", "Proteína", m.protein],
      ["carbohydrates", "Carboidratos", m.carbs],
      ["fats", "Gordura", m.fat],
    ] as const
  ).map(([key, label, color]) => {
    const item = pickProgress(progress, key)
    return { key, label, color, item, kcal: (item?.consumed ?? 0) * KCAL_PER_GRAM[key] }
  })
  const totalMacroKcal = macroKcal.reduce((total, macro) => total + macro.kcal, 0)
  const macros = macroKcal.map(macro => ({ ...macro, share: totalMacroKcal ? macro.kcal / totalMacroKcal : 0 }))

  return (
    <>
      <View style={{ flexDirection: "row", alignItems: "center", gap: spacing[5] }}>
        <DonutChart
          data={macros.map(macro => ({ name: macro.label, value: macro.kcal, color: macro.color }))}
          accessibilityLabel={`Calorias por macro: ${macros.map(macro => `${macro.label} ${formatPercent(macro.share)}`).join(", ")}`}
        >
          <Text variant="value">{formatNumber(kcal?.consumed ?? 0)}</Text>
          <Text variant="caption" tone="muted">
            de {formatNumber(kcal?.target ?? 0)} kcal
          </Text>
        </DonutChart>
        <View style={{ flex: 1, gap: spacing[3] }}>
          {macros.map(macro => (
            <View key={macro.key} style={{ flexDirection: "row", alignItems: "center", gap: spacing[2] }}>
              <View style={{ width: 8, height: 8, borderRadius: radii.full, backgroundColor: macro.color }} />
              <Text variant="sm" tone="secondary" style={{ flex: 1 }}>
                {macro.label}
              </Text>
              <Text variant="captionStrong">{formatPercent(macro.share)}</Text>
            </View>
          ))}
        </View>
      </View>
      {macros.map(macro => (
        <MacroBar
          key={macro.key}
          label={macro.label}
          value={macro.item?.consumed ?? 0}
          goal={macro.item?.target ?? 0}
          unit="g"
          color={macro.color}
        />
      ))}
    </>
  )
}
