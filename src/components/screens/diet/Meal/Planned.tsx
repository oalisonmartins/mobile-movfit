import { Plus } from "lucide-react-native"
import { Pressable, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import { useUnitSystem } from "@/hooks/use-unit-system"
import { formatNumber } from "@/utils/numbers/format-number"
import { formatFoodAmount } from "@/utils/units/format-food-amount"
import { useMeal } from "./context"

const ACTION_SIZE = 32

export const Planned = () => {
  const {
    theme: { colors, radii, sizes, spacing },
  } = useUnistyles()
  const { meal, pendingPlannedFoods, isLogging, onLogPlannedFoods } = useMeal()
  const { unitSystem } = useUnitSystem()
  const planned = colors.diet.planned

  if (pendingPlannedFoods.length === 0) return null

  const pendingCalories = pendingPlannedFoods.reduce(
    (total, food) => total + food.calories,
    0,
  )

  return (
    <View
      style={{
        gap: spacing[1],
        padding: spacing[3],
        borderRadius: radii.field,
        borderWidth: 1,
        borderStyle: "dashed",
        borderColor: planned.border,
        backgroundColor: planned.background,
      }}
    >
      <View style={[styles.row, { gap: spacing[2] }]}>
        <Text variant="overline" color={planned.title} style={styles.grow}>
          Do seu plano · {formatNumber(pendingCalories)} kcal
        </Text>
        {pendingPlannedFoods.length > 1 ? (
          <Pressable
            onPress={() => onLogPlannedFoods(pendingPlannedFoods)}
            disabled={isLogging}
            accessibilityRole="button"
            accessibilityLabel={`Registrar todos os ${pendingPlannedFoods.length} alimentos planejados de ${meal.name}`}
            hitSlop={spacing[2]}
            style={({ pressed }) => ({
              opacity: pressed || isLogging ? 0.6 : 1,
            })}
          >
            <Text variant="label" color={planned.action}>
              Registrar tudo
            </Text>
          </Pressable>
        ) : null}
      </View>

      {pendingPlannedFoods.map(food => (
        <View
          key={food.foodId}
          style={[styles.row, { gap: spacing[3], minHeight: sizes.minTouch }]}
        >
          <View style={styles.grow}>
            <Text variant="body" numberOfLines={1}>
              {food.name}
            </Text>
            <Text variant="caption" tone="muted">
              {formatFoodAmount(food.amount, unitSystem)} ·{" "}
              {formatNumber(food.calories)} kcal
            </Text>
          </View>
          <Pressable
            onPress={() => onLogPlannedFoods([food])}
            disabled={isLogging}
            accessibilityRole="button"
            accessibilityLabel={`Registrar ${food.name}, ${formatFoodAmount(food.amount, unitSystem)}`}
            hitSlop={(sizes.minTouch - ACTION_SIZE) / 2}
            style={({ pressed }) => [
              styles.action,
              {
                borderRadius: radii.full,
                backgroundColor: planned.actionBackground,
                opacity: pressed || isLogging ? 0.6 : 1,
              },
            ]}
          >
            <Plus
              size={sizes.icon.sm}
              color={planned.action}
              strokeWidth={2.6}
            />
          </Pressable>
        </View>
      ))}
    </View>
  )
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  grow: {
    flex: 1,
  },
  action: {
    width: ACTION_SIZE,
    height: ACTION_SIZE,
    alignItems: "center",
    justifyContent: "center",
  },
})
