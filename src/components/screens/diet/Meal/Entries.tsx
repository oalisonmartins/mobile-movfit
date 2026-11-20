import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { SortableList } from "@/components/common/SortableList"
import { Text } from "@/components/common/Text"
import { useUnitSystem } from "@/hooks/use-unit-system"
import { formatNumber } from "@/utils/numbers/format-number"
import { sumEntriesMacros } from "@/utils/nutrition/sum-entries-macros"
import { formatFoodAmount } from "@/utils/units/format-food-amount"
import { useMeal } from "./context"

const formatGrams = (value: number | null) => `${formatNumber(value ?? 0, 1)} g`

export const Entries = () => {
  const {
    theme: { colors, spacing },
  } = useUnistyles()
  const { entries, onReorderEntries } = useMeal()
  const { unitSystem } = useUnitSystem()
  const mealColors = colors.meal

  if (entries.length === 0) return null

  const totals = sumEntriesMacros(entries)
  const isSortable = entries.length > 1

  return (
    <View>
      <SortableList.Root onReorder={onReorderEntries}>
        {entries.map((entry, entryIndex) => (
          <SortableList.Item key={entry.id} index={entryIndex}>
            <View
              style={[
                styles.row,
                {
                  gap: spacing[2],
                  paddingVertical: spacing[2.5],
                  borderTopWidth: entryIndex === 0 ? 0 : 1,
                  borderTopColor: mealColors.divider,
                  backgroundColor: colors.panel.background,
                },
              ]}
            >
              {isSortable ? (
                <SortableList.Handle
                  accessibilityLabel={`Reordenar ${entry.food.name}`}
                />
              ) : null}
              <View style={styles.text}>
                <Text
                  variant="bodyStrong"
                  color={mealColors.item}
                  numberOfLines={1}
                >
                  {entry.food.name}
                </Text>
                <Text variant="caption" color={mealColors.itemMeta}>
                  {formatFoodAmount(entry.amountConsumed, unitSystem)} · P{" "}
                  {formatGrams(entry.macros.proteinsInGrams)} · C{" "}
                  {formatGrams(entry.macros.carbohydratesInGrams)} · G{" "}
                  {formatGrams(entry.macros.fatsInGrams)}
                </Text>
              </View>
              <Text variant="label">
                {formatNumber(entry.macros.calories)} kcal
              </Text>
            </View>
          </SortableList.Item>
        ))}
      </SortableList.Root>

      {entries.length > 1 ? (
        <Text
          variant="captionStrong"
          tone="secondary"
          style={{
            paddingTop: spacing[2],
            borderTopWidth: 1,
            borderTopColor: mealColors.divider,
          }}
        >
          Total · P {formatGrams(totals.proteinsInGrams)} · C{" "}
          {formatGrams(totals.carbohydratesInGrams)} · G{" "}
          {formatGrams(totals.fatsInGrams)}
        </Text>
      ) : null}
    </View>
  )
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  text: {
    flex: 1,
  },
})
