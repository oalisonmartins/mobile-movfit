import { X } from "lucide-react-native"
import { Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { fromGrams } from "@/application/adapters/units"
import { formatNumber } from "@/application/helpers/numbers/format-number"
import { formatFoodAmount } from "@/application/helpers/units/format-food-amount"
import { useUnitSystem } from "@/application/hooks/use-unit-system"
import { Text } from "@/shared/components/text"

interface FoodRowProps {
  name: string
  grams: number
  calories: number
  isFirst: boolean
  onRemove?: () => void
}

export function FoodRow({
  name,
  grams,
  calories,
  isFirst,
  onRemove,
}: FoodRowProps) {
  const {
    theme: { colors, spacing, sizes },
  } = useUnistyles()
  const meal = colors.meal
  const { unitSystem } = useUnitSystem()

  return (
    <View
      style={[
        styles.container,
        {
          gap: spacing[3],
          paddingVertical: spacing[2.5],
          borderTopWidth: isFirst ? 0 : 1,
        },
      ]}
    >
      <View style={styles.texts}>
        <Text variant="bodyStrong" color={meal.item} numberOfLines={1}>
          {name}
        </Text>

        <Text variant="caption" color={meal.itemMeta}>
          {formatFoodAmount(fromGrams(grams, unitSystem), unitSystem)} ·{" "}
          {formatNumber(calories)} kcal
        </Text>
      </View>

      {!!onRemove && (
        <Pressable
          onPress={onRemove}
          accessibilityRole="button"
          accessibilityLabel={`Remover ${name}`}
          hitSlop={spacing[1.5]}
          style={({ pressed }) => {
            return [styles.remove, { opacity: pressed ? 0.6 : 1 }]
          }}
        >
          <X size={sizes.icon.sm} color={colors.text.muted} />
        </Pressable>
      )}
    </View>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    container: {
      flexDirection: "row",
      alignItems: "center",
      borderTopColor: theme.colors.meal.divider,
    },
    texts: {
      flex: 1,
      gap: 2,
    },
    remove: {
      width: 32,
      height: 32,
      alignItems: "center",
      justifyContent: "center",
    },
  }
})
