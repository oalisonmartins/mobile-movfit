import { View } from "react-native"
import { Input } from "@/components/common/Input"
import { Panel } from "@/components/common/Panel"
import { Text } from "@/components/common/Text"
import { DietBuilder } from "@/components/screens/diet/DietBuilder"
import type { MealDraft, MealRecipeDraft } from "@/types/diet-draft"
import {
  calculateFoodDraftCalories,
  calculateMealDraftCalories,
} from "@/utils/diets/calculate-meal-draft-calories"
import { maskClock } from "@/utils/masks/mask-clock"
import { useDietEditorStyles } from "./styles"
import type { FoodPickerTarget } from "./types"

type Props = {
  meal: MealDraft
  title: string
  errors: Record<string, string>
  onUpdateMeal: (mealKey: string, patch: Partial<MealDraft>) => void
  onRemoveMeal: (meal: MealDraft) => void
  onUpdateRecipe: (
    mealKey: string,
    recipeKey: string,
    patch: Partial<MealRecipeDraft>,
  ) => void
  onAddRecipe: (mealKey: string) => void
  onRemoveRecipe: (mealKey: string, recipeKey: string) => void
  onPickFood: (target: FoodPickerTarget) => void
}

export const MealPanel = ({
  meal,
  title,
  errors,
  onUpdateMeal,
  onRemoveMeal,
  onUpdateRecipe,
  onAddRecipe,
  onRemoveRecipe,
  onPickFood,
}: Props) => {
  const styles = useDietEditorStyles()

  return (
    <Panel.Root>
      <DietBuilder.MealHeader
        title={title}
        time={meal.time}
        calories={calculateMealDraftCalories(meal)}
        onRemove={() => onRemoveMeal(meal)}
      />

      <View style={styles.timeField}>
        <Input
          label="Horário"
          placeholder="07:00"
          keyboardType="number-pad"
          value={meal.time}
          onChangeText={text =>
            onUpdateMeal(meal.key, { time: maskClock(text) })
          }
          error={errors[`${meal.key}.time`]}
          maxLength={5}
        />
      </View>

      {meal.foods.length > 0 && (
        <View>
          {meal.foods.map((food, foodIndex) => (
            <DietBuilder.FoodRow
              key={food.foodId}
              name={food.name}
              grams={food.grams}
              calories={calculateFoodDraftCalories(food)}
              isFirst={foodIndex === 0}
              onRemove={() =>
                onUpdateMeal(meal.key, {
                  foods: meal.foods.filter(
                    currentFood => currentFood.foodId !== food.foodId,
                  ),
                })
              }
            />
          ))}
        </View>
      )}

      {errors[`${meal.key}.foods`] ? (
        <Text variant="caption" tone="danger">
          {errors[`${meal.key}.foods`]}
        </Text>
      ) : null}

      {meal.recipes.map(recipe => (
        <DietBuilder.RecipeCard
          key={recipe.key}
          recipe={recipe}
          nameError={errors[`${recipe.key}.name`]}
          ingredientsError={errors[`${recipe.key}.ingredients`]}
          onChangeName={recipeName =>
            onUpdateRecipe(meal.key, recipe.key, { name: recipeName })
          }
          onRemove={() => onRemoveRecipe(meal.key, recipe.key)}
          onAddIngredient={() =>
            onPickFood({ mealKey: meal.key, recipeKey: recipe.key })
          }
          onRemoveIngredient={foodId =>
            onUpdateRecipe(meal.key, recipe.key, {
              ingredients: recipe.ingredients.filter(
                ingredient => ingredient.foodId !== foodId,
              ),
            })
          }
        />
      ))}

      <View style={styles.links}>
        <DietBuilder.AddFoodLink
          mealName={title}
          onPress={() => onPickFood({ mealKey: meal.key })}
        />
        <DietBuilder.AddRecipeLink
          mealName={title}
          onPress={() => onAddRecipe(meal.key)}
        />
      </View>
    </Panel.Root>
  )
}
