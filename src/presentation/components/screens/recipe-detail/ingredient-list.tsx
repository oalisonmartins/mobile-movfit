import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { ROW_MIN_HEIGHT } from "@/presentation/constants/recipe-detail/ingredient-list"
import { Text } from "@/shared/components/text"
import { fonts, radii, spacing } from "@/shared/theme"

type Ingredient = {
  key: string
  name: string
  amountLabel: string
}

interface IngredientListProps {
  title: string
  ingredients: Ingredient[]
}

export function IngredientList({ title, ingredients }: IngredientListProps) {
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
        {ingredients.map((ingredient, ingredientIndex) => {
          return (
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
          )
        })}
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
