import { PlusCircle } from "lucide-react-native"
import { Pressable, View } from "react-native"
import { useTheme } from "@/contexts/theme"
import type { DietMeal } from "@/types/diet"
import type { NutritionEntry } from "@/types/nutrition-entry"
import { formatClockFromSeconds } from "@/utils/dates/format-clock-from-seconds"
import { getMealIcon } from "@/utils/meals/get-meal-icon"
import { formatNumber } from "@/utils/numbers/format-number"
import { EmptyState } from "./Feedback"
import { Panel } from "./Panel"
import { Text } from "./Text"

const g = (v: number | null) => `${formatNumber(v ?? 0, 1)}g`

export function MealCard({
  meal,
  entries,
  onAddFood,
}: {
  meal: DietMeal
  entries: NutritionEntry[]
  onAddFood: () => void
}) {
  const { colors, spacing, radii, sizes } = useTheme()
  const m = colors.meal
  const Icon = getMealIcon(meal.scheduledTimeInSeconds)
  const kcal = entries.reduce((s, e) => s + e.macros.calories, 0)
  const planned = meal.foods.reduce((s, f) => s + f.calories, 0)

  return (
    <Panel.Container padding={sizes.panel.padding - 2}>
      <View style={{ flexDirection: "row", alignItems: "center", gap: spacing[3] }}>
        <View
          style={{
            width: 38,
            height: 38,
            borderRadius: radii.md,
            backgroundColor: m.iconBackground,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Icon size={sizes.icon.md} color={m.icon} />
        </View>
        <View style={{ flex: 1 }}>
          <Text variant="panelTitle" accessibilityRole="header">
            {meal.name}
          </Text>
          <Text variant="caption" tone="muted">
            {formatClockFromSeconds(meal.scheduledTimeInSeconds)} · planejado {formatNumber(planned)} kcal
          </Text>
        </View>
        <View
          style={{
            paddingHorizontal: spacing[2.5],
            paddingVertical: spacing[1],
            borderRadius: radii.full,
            backgroundColor: m.kcalBackground,
          }}
        >
          <Text variant="label" color={m.kcalText}>
            {formatNumber(kcal)} kcal
          </Text>
        </View>
      </View>

      {entries.length === 0 ? (
        <EmptyState variant="inline" icon={PlusCircle} title="Nenhum alimento registrado ainda nesta refeição" />
      ) : (
        <View>
          {entries.map((e, i) => (
            <View
              key={e.id}
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: spacing[3],
                paddingVertical: spacing[2.5],
                borderTopWidth: i === 0 ? 0 : 1,
                borderTopColor: m.divider,
              }}
            >
              <View style={{ flex: 1 }}>
                <Text variant="bodyStrong" color={m.item} numberOfLines={1}>
                  {e.food.name}
                </Text>
                <Text variant="caption" color={m.itemMeta}>
                  {formatNumber(e.amountConsumedInGrams)} g · P {g(e.macros.proteinsInGrams)} · C{" "}
                  {g(e.macros.carbohydratesInGrams)} · G {g(e.macros.fatsInGrams)}
                </Text>
              </View>
              <Text variant="label">{formatNumber(e.macros.calories)} kcal</Text>
            </View>
          ))}
        </View>
      )}

      <Pressable
        onPress={onAddFood}
        accessibilityRole="button"
        accessibilityLabel={`Adicionar alimento em ${meal.name}`}
        style={{ flexDirection: "row", alignItems: "center", gap: spacing[1.5], minHeight: sizes.minTouch - 8 }}
      >
        <PlusCircle size={sizes.icon.sm} color={m.addText} />
        <Text variant="label" color={m.addText}>
          Adicionar alimento
        </Text>
      </Pressable>
    </Panel.Container>
  )
}
