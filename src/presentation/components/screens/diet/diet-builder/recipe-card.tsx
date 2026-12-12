import { Trash2 } from "lucide-react-native"
import { Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { radii } from "@/constants/theme"
import type { DraftMealRecipe } from "@/domain/types/draft-diet"
import { Input } from "@/presentation/components/shared/input"
import { Text } from "@/presentation/components/shared/text"
import { calculateDraftFoodCalories } from "@/utils/diets/calculate-draft-meal-calories/calculate-draft-food-calories"
import { calculateDraftRecipeCalories } from "@/utils/diets/calculate-draft-meal-calories/calculate-draft-recipe-calories"
import { formatNumber } from "@/utils/numbers/format-number"
import { AddFoodLink } from "./add-food-link"
import { FoodRow } from "./food-row"

interface RecipeCardProps {
  recipe: DraftMealRecipe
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
}: RecipeCardProps) => {
  const {
    theme: { colors, spacing, sizes },
  } = useUnistyles()
  const recipeName = recipe.name.trim() || "Nova receita"
  const isExistingRecipe = Boolean(recipe.recipeId)

  return (
    <View style={[styles.container, { gap: spacing[2], padding: spacing[3] }]}>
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
          {formatNumber(calculateDraftRecipeCalories(recipe))} kcal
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

      {!isExistingRecipe && (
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
              calories={calculateDraftFoodCalories(ingredient)}
              isFirst={ingredientIndex === 0}
              onRemove={
                !isExistingRecipe
                  ? () => onRemoveIngredient(ingredient.foodId)
                  : undefined
              }
            />
          ))}
        </View>
      )}

      {ingredientsError && (
        <Text variant="caption" tone="danger">
          {ingredientsError}
        </Text>
      )}

      {!isExistingRecipe && (
        <AddFoodLink
          mealName={recipeName}
          label="Adicionar ingrediente"
          onPress={onAddIngredient}
        />
      )}
    </View>
  )
}

const styles = StyleSheet.create(theme => ({
  container: {
    borderWidth: 1,
    borderColor: theme.colors.meal.divider,
    backgroundColor: theme.colors.surface.subtle,
    borderRadius: radii.card,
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
}))
