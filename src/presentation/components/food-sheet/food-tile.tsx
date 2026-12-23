import { Plus } from "lucide-react-native"
import { Pressable, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { scaleMacros } from "@/application/adapters/diet"
import { fromGrams } from "@/application/adapters/units"
import { formatNumber } from "@/application/helpers/numbers/format-number"
import { formatFoodAmount } from "@/application/helpers/units/format-food-amount"
import { useUnitSystem } from "@/application/hooks/use-unit-system"
import { QUICK_ADD_SIZE } from "@/presentation/constants/food-sheet"
import { FOOD_SOURCE_LABELS } from "@/presentation/constants/food-sources"
import { Text } from "@/shared/components/text"
import { type Food } from "@/shared/contracts/diet"
import { FoodThumb } from "./food-thumb"
import { MacroDot } from "./macro-dot"
import { styles } from "./styles"

interface FoodTileProps {
  food: Food
  grams: number
  isQuickAddDisabled?: boolean
  onPress: () => void
  onQuickAdd: () => void
}

export function FoodTile({
  food,
  grams,
  isQuickAddDisabled = false,
  onPress,
  onQuickAdd,
}: FoodTileProps) {
  const {
    theme: { colors, radii, sizes, spacing },
  } = useUnistyles()
  const tokens = colors.searchResult
  const macroColors = colors.progress.macros
  const macros = scaleMacros(food, grams)
  const { unitSystem } = useUnitSystem()
  const amountLabel = formatFoodAmount(fromGrams(grams, unitSystem), unitSystem)
  const origin = [food.brand, FOOD_SOURCE_LABELS[food.source]]
    .filter(Boolean)
    .join(" · ")

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${food.name}, ${formatNumber(macros.calories)} quilocalorias em ${amountLabel}. Ver detalhes`}
      style={({ pressed }) => {
        return [
          styles.row,
          {
            gap: spacing[3],
            padding: spacing[3],
            borderRadius: radii.tile,
            borderWidth: 1,
            borderColor: tokens.border,
            backgroundColor: pressed ? tokens.pressed : tokens.background,
          },
        ]
      }}
    >
      <FoodThumb food={food} />

      <View style={[styles.grow, { gap: spacing[0.5] }]}>
        <Text variant="bodyStrong" numberOfLines={2}>
          {food.name}
        </Text>

        <Text variant="caption" tone="muted" numberOfLines={1}>
          {origin}
        </Text>

        <View
          style={[styles.row, { gap: spacing[2.5], marginTop: spacing[0.5] }]}
        >
          <MacroDot
            label="P"
            value={macros.proteins}
            color={macroColors.protein}
          />

          <MacroDot label="C" value={macros.carbs} color={macroColors.carbs} />

          <MacroDot label="Fib" value={macros.fibers} color={macroColors.fat} />
        </View>
      </View>

      <View style={styles.calories}>
        <Text variant="panelTitle" color={tokens.value}>
          {formatNumber(macros.calories)}
        </Text>

        <Text variant="micro" color={tokens.unit}>
          kcal
        </Text>

        <Text variant="micro" color={tokens.unit}>
          {amountLabel}
        </Text>
      </View>

      <Pressable
        onPress={onQuickAdd}
        disabled={isQuickAddDisabled}
        accessibilityRole="button"
        accessibilityLabel={`Adicionar ${amountLabel} de ${food.name}`}
        hitSlop={(sizes.minTouch - QUICK_ADD_SIZE) / 2}
        style={({ pressed }) => {
          return [
            styles.quickAdd,
            {
              borderRadius: radii.full,
              backgroundColor: tokens.addBackground,
              opacity: pressed || isQuickAddDisabled ? 0.6 : 1,
            },
          ]
        }}
      >
        <Plus size={sizes.icon.sm} color={tokens.addIcon} strokeWidth={2.8} />
      </Pressable>
    </Pressable>
  )
}
