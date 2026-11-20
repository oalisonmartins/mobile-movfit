import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { DonutChart } from "@/components/common/Charts"
import { ProgressTrack } from "@/components/common/Progress"
import { Text } from "@/components/common/Text"
import { NutritionProgressItem } from "@/hooks/queries/nutrition/use-nutrition-progress"
import { formatNumber } from "@/utils/numbers/format-number"
import { pickProgress } from "@/utils/nutrition/pick-progress"

// Fatores de Atwater: quantas kcal cada grama do macro fornece.
const KCAL_PER_GRAM = { proteins: 4, carbohydrates: 4, fats: 9 } as const

type Props = {
  progress: NutritionProgressItem[] | undefined
}

export const MacroSummary = ({ progress }: Props) => {
  const {
    theme: { colors, sizes, spacing },
  } = useUnistyles()
  const macroColors = colors.progress.macros
  const calories = pickProgress(progress, "calories")

  const macros = (
    [
      ["proteins", "Proteína", macroColors.protein],
      ["carbohydrates", "Carboidratos", macroColors.carbs],
      ["fats", "Gordura", macroColors.fat],
    ] as const
  ).map(([key, label, color]) => {
    const item = pickProgress(progress, key)
    const consumed = item?.consumed ?? 0
    const target = item?.target ?? 0

    return {
      key,
      label,
      color,
      consumed,
      target,
      calories: consumed * KCAL_PER_GRAM[key],
    }
  })

  const describeMacro = (macro: (typeof macros)[number]) =>
    `${macro.label} ${formatNumber(macro.consumed)} de ${formatNumber(macro.target)} gramas`

  return (
    <View
      style={{ flexDirection: "row", alignItems: "center", gap: spacing[4] }}
    >
      <DonutChart
        data={macros.map(macro => ({
          name: macro.label,
          value: macro.calories,
          color: macro.color,
        }))}
        accessibilityLabel={`${formatNumber(calories?.consumed ?? 0)} de ${formatNumber(calories?.target ?? 0)} quilocalorias. ${macros.map(describeMacro).join(", ")}`}
      >
        <Text variant="value">{formatNumber(calories?.consumed ?? 0)}</Text>
        <Text variant="caption" tone="muted">
          de {formatNumber(calories?.target ?? 0)} kcal
        </Text>
      </DonutChart>

      <View style={{ flex: 1, gap: spacing[3] }}>
        {macros.map(macro => (
          <View key={macro.key} style={{ gap: spacing[1] }}>
            <Text variant="captionStrong" tone="secondary" numberOfLines={1}>
              {macro.label}
            </Text>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: spacing[2],
              }}
            >
              <View style={{ flex: 1 }}>
                <ProgressTrack
                  value={macro.target > 0 ? macro.consumed / macro.target : 0}
                  color={macro.color}
                  height={sizes.progress.heightSm}
                />
              </View>
              <Text variant="captionStrong">
                {formatNumber(macro.consumed)}
                <Text variant="caption" tone="muted">
                  /{formatNumber(macro.target)} g
                </Text>
              </Text>
            </View>
          </View>
        ))}
      </View>
    </View>
  )
}
