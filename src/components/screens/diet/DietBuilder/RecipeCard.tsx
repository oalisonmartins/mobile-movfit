import { Trash2 } from "lucide-react-native"
import { Pressable, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Input } from "@/components/common/Input"
import { Text } from "@/components/common/Text"
import type { MealRecipeDraft } from "@/types/diet-draft"
import {
  calculateFoodDraftCalories,
  calculateRecipeDraftCalories,
} from "@/utils/diets/calculate-meal-draft-calories"
import { formatNumber } from "@/utils/numbers/format-number"
import { AddFoodLink } from "./AddFoodLink"
import { FoodRow } from "./FoodRow"

type Props = {
  recipe: MealRecipeDraft
  nameError?: string
  ingredientsError?: string
  onChangeName: (name: string) => void
  onRemove: () => void
  onAddIngredient: () => void
  onRemoveIngredient: (foodId: string) => void
}

export const RecipeCard = ({
  recipe,
  nameError,
  ingredientsError,
  onChangeName,
  onRemove,
  onAddIngredient,
  onRemoveIngredient,
}: Props) => {
  const {
    theme: { colors, spacing, sizes, radii },
  } = useUnistyles()
  const recipeName = recipe.name.trim() || "Nova receita"
  const isExistingRecipe = Boolean(recipe.recipeId)

  return (
    <View
      style={[
        styles.container,
        {
          gap: spacing[2],
          padding: spacing[3],
          borderRadius: radii.card,
          borderColor: colors.meal.divider,
          backgroundColor: colors.surface.subtle,
        },
      ]}
    >
      <View style={[styles.header, { gap: spacing[2] }]}>
        <View style={styles.headerTexts}>
          <Text variant="caption" color={colors.meal.itemMeta}>
            Receita
          </Text>
          <Text variant="bodyStrong" color={colors.meal.item} numberOfLines={1}>
            {recipeName}
          </Text>
        </View>

        <Text variant="caption" color={colors.meal.kcalText}>
          {formatNumber(calculateRecipeDraftCalories(recipe))} kcal
        </Text>

        <Pressable
          onPress={onRemove}
          accessibilityRole="button"
          accessibilityLabel={`Remover receita ${recipeName}`}
          hitSlop={spacing[1.5]}
          style={({ pressed }) => [
            styles.remove,
            { opacity: pressed ? 0.6 : 1 },
          ]}
        >
          <Trash2 size={sizes.icon.sm} color={colors.text.muted} />
        </Pressable>
      </View>

      {isExistingRecipe ? null : (
        <Input
          label="Nome da receita"
          placeholder="Ex.: Panqueca proteica"
          value={recipe.name}
          onChangeText={onChangeName}
          error={nameError}
          maxLength={60}
        />
      )}

      {recipe.ingredients.length > 0 && (
        <View>
          {recipe.ingredients.map((ingredient, ingredientIndex) => (
            <FoodRow
              key={ingredient.foodId}
              name={ingredient.name}
              grams={ingredient.grams}
              calories={calculateFoodDraftCalories(ingredient)}
              isFirst={ingredientIndex === 0}
              onRemove={
                isExistingRecipe
                  ? undefined
                  : () => onRemoveIngredient(ingredient.foodId)
              }
            />
          ))}
        </View>
      )}

      {ingredientsError ? (
        <Text variant="caption" tone="danger">
          {ingredientsError}
        </Text>
      ) : null}

      {isExistingRecipe ? null : (
        <AddFoodLink
          mealName={recipeName}
          label="Adicionar ingrediente"
          onPress={onAddIngredient}
        />
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
  },
  headerTexts: {
    flex: 1,
    gap: 2,
  },
  remove: {
    width: 32,
    height: 32,
    alignItems: "center",
    justifyContent: "center",
  },
})
