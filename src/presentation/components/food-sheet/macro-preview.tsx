import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { scaleMacros } from "@/application/adapters/diet"
import { formatNumber } from "@/application/helpers/numbers/format-number"
import { Text } from "@/shared/components/text"
import type { Food } from "@/shared/contracts/diet"
import { radii } from "@/shared/theme"

interface MacroPreviewProps {
  food: Food
  grams: number
}

export function MacroPreview({ food, grams }: MacroPreviewProps) {
  const {
    theme: { colors, spacing },
  } = useUnistyles()
  const macroColors = colors.progress.macros
  const macros = scaleMacros(food, grams)

  const items = [
    {
      label: "Calorias",
      value: `${formatNumber(macros.calories)} kcal`,
      color: macroColors.calories,
    },
    {
      label: "Proteínas",
      value: `${formatNumber(macros.proteins, 1)} g`,
      color: macroColors.protein,
    },
    {
      label: "Carboidratos",
      value: `${formatNumber(macros.carbs, 1)} g`,
      color: macroColors.carbs,
    },
    {
      label: "Fibras",
      value: `${formatNumber(macros.fibers, 1)} g`,
      color: macroColors.fat,
    },
  ]

  return (
    <View
      accessibilityLabel="Prévia de macros"
      style={[styles.container, { gap: spacing[2] }]}
    >
      {items.map(item => {
        return (
          <View
            key={item.label}
            style={[styles.item, { padding: spacing[3], gap: spacing[0.5] }]}
          >
            <View style={[styles.label, { gap: spacing[1.5] }]}>
              <View style={[styles.dot, { backgroundColor: item.color }]} />

              <Text variant="caption" tone="muted">
                {item.label}
              </Text>
            </View>

            <Text variant="panelTitle">{item.value}</Text>
          </View>
        )
      })}
    </View>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    container: {
      flexDirection: "row",
      flexWrap: "wrap",
    },
    item: {
      width: "48.5%",
      backgroundColor: theme.colors.surface.subtle,
      borderRadius: radii.field,
    },
    label: {
      flexDirection: "row",
      alignItems: "center",
    },
    dot: {
      width: 8,
      height: 8,
      borderRadius: 4,
    },
  }
})
