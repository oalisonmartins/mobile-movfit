import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { ROW_MIN_HEIGHT } from "@/constants/recipe-detail/ingredient-list"
import { fonts, radii, spacing } from "@/constants/theme"
import { Text } from "@/presentation/components/shared/text"

type Ingredient = {
  key: string
  name: string
  amountLabel: string
}

interface IngredientListProps {
  title: string
  ingredients: Ingredient[]
}

export const IngredientList = ({ title, ingredients }: IngredientListProps) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const { recipes } = colors

  return (
    <View style={styles.container}>
      <Text
        variant="label"
        tone="muted"
        accessibilityRole="header"
        style={styles.title}
      >
        {title}
      </Text>

      <View style={[styles.card, { backgroundColor: recipes.card }]}>
        {ingredients.map((ingredient, ingredientIndex) => (
          <View
            key={ingredient.key}
            style={[
              styles.row,
              ingredientIndex > 0 && {
                borderTopWidth: 1,
                borderTopColor: recipes.divider,
              },
            ]}
          >
            <Text variant="body" style={styles.name} numberOfLines={2}>
              {ingredient.name}
            </Text>

            <Text variant="sm" tone="muted" style={styles.amount}>
              {ingredient.amountLabel}
            </Text>
          </View>
        ))}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    gap: spacing[1.5],
  },
  title: {
    paddingHorizontal: spacing[1],
  },
  card: {
    borderRadius: radii["2xl"],
    paddingVertical: spacing[0.5],
    paddingHorizontal: spacing[4],
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[3],
    minHeight: ROW_MIN_HEIGHT,
  },
  name: {
    flex: 1,
    fontFamily: fonts.semibold,
  },
  amount: {
    fontVariant: ["tabular-nums"],
  },
})
