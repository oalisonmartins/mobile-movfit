import { Plus } from "lucide-react-native"
import { Pressable, StyleSheet, View } from "react-native"
import { FOOD_SOURCE_LABELS } from "@/constants/food-sources"
import { useTheme } from "@/contexts/theme"
import type { Food } from "@/types/diet"
import { scaleMacros } from "@/utils/foods/scale-macros"
import { formatNumber } from "@/utils/numbers/format-number"
import { Text } from "../Text"
import { FoodThumb } from "./FoodThumb"

const QUICK_ADD_SIZE = 32

interface FoodTileProps {
  food: Food
  grams: number
  isQuickAddDisabled?: boolean
  onPress: () => void
  onQuickAdd: () => void
}

interface MacroDotProps {
  label: string
  value: number
  color: string
}

const MacroDot = ({ label, value, color }: MacroDotProps) => {
  const { spacing } = useTheme()

  return (
    <View style={[styles.row, { gap: spacing[1] }]}>
      <View style={[styles.dot, { backgroundColor: color }]} />
      <Text variant="micro" tone="muted">
        {label} {formatNumber(value, 1)}
      </Text>
    </View>
  )
}

export const FoodTile = ({ food, grams, isQuickAddDisabled = false, onPress, onQuickAdd }: FoodTileProps) => {
  const { colors, radii, sizes, spacing } = useTheme()
  const tokens = colors.searchResult
  const macroColors = colors.progress.macros
  const macros = scaleMacros(food, grams)
  const origin = [food.brand, FOOD_SOURCE_LABELS[food.source]].filter(Boolean).join(" · ")

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${food.name}, ${formatNumber(macros.calories)} quilocalorias em ${formatNumber(grams)} gramas. Ver detalhes`}
      style={({ pressed }) => [
        styles.row,
        {
          gap: spacing[3],
          padding: spacing[3],
          borderRadius: radii.tile,
          borderWidth: 1,
          borderColor: tokens.border,
          backgroundColor: pressed ? tokens.pressed : tokens.background,
        },
      ]}
    >
      <FoodThumb food={food} />

      <View style={[styles.grow, { gap: spacing[0.5] }]}>
        <Text variant="bodyStrong" numberOfLines={2}>
          {food.name}
        </Text>
        <Text variant="caption" tone="muted" numberOfLines={1}>
          {origin}
        </Text>
        <View style={[styles.row, { gap: spacing[2.5], marginTop: spacing[0.5] }]}>
          <MacroDot label="P" value={macros.proteins} color={macroColors.protein} />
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
          {formatNumber(grams)} g
        </Text>
      </View>

      <Pressable
        onPress={onQuickAdd}
        disabled={isQuickAddDisabled}
        accessibilityRole="button"
        accessibilityLabel={`Adicionar ${formatNumber(grams)} gramas de ${food.name}`}
        hitSlop={(sizes.minTouch - QUICK_ADD_SIZE) / 2}
        style={({ pressed }) => [
          styles.quickAdd,
          {
            borderRadius: radii.full,
            backgroundColor: tokens.addBackground,
            opacity: pressed || isQuickAddDisabled ? 0.6 : 1,
          },
        ]}
      >
        <Plus size={sizes.icon.sm} color={tokens.addIcon} strokeWidth={2.8} />
      </Pressable>
    </Pressable>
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
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  calories: {
    alignItems: "flex-end",
  },
  quickAdd: {
    width: QUICK_ADD_SIZE,
    height: QUICK_ADD_SIZE,
    alignItems: "center",
    justifyContent: "center",
  },
})
