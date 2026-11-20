import { View } from "react-native"
import { Button } from "@/components/common/Button"
import { FoodSheet } from "@/components/common/FoodSheet"
import { BackHeader, StickyFooter } from "@/components/common/Layout"
import { MealTypePicker } from "@/components/screens/diet/MealTypePicker"
import { BuilderStep } from "./BuilderStep"
import { MealTypesStep } from "./MealTypesStep"
import { useDietEditorStyles } from "./styles"
import type { Props } from "./types"
import { useDietEditor } from "./use-diet-editor"

export const DietEditor = ({
  title,
  initialName,
  initialMeals,
  initialTypeIds,
  initialStep,
  mealsPerDay,
  submitLabel,
  isSubmitting,
  notice,
  onCancel,
  onSubmit,
}: Props) => {
  const styles = useDietEditorStyles()
  const editor = useDietEditor({
    initialName,
    initialMeals,
    initialTypeIds,
    initialStep,
    onSubmit,
  })
  const isTypesStep = editor.step === "types"

  return (
    <View style={styles.container}>
      <BackHeader
        title={isTypesStep ? `${title} · Refeições` : `${title} · Alimentos`}
        onBack={() => (isTypesStep ? onCancel() : editor.setStep("types"))}
      />
      {isTypesStep ? (
        <MealTypesStep
          mealsPerDay={mealsPerDay}
          options={editor.mealTypeOptions}
          selectedTypeIds={editor.selectedTypeIds}
          onToggle={editor.toggleMealType}
          onRemove={editor.removeCustomMealTypeOption}
          onCreate={() => editor.setIsCreatingMealType(true)}
        />
      ) : (
        <BuilderStep
          editor={editor}
          mealsPerDay={mealsPerDay}
          notice={notice}
        />
      )}

      <StickyFooter>
        {isTypesStep ? (
          <Button
            label={
              editor.selectedTypeIds.length
                ? `Continuar com ${editor.selectedTypeIds.length}`
                : "Selecione ao menos uma"
            }
            disabled={
              !editor.selectedTypeIds.length &&
              !editor.meals.some(meal => meal.typeId === undefined)
            }
            onPress={editor.continueToBuilder}
            style={styles.grow}
          />
        ) : (
          <>
            <Button
              label="Refeições"
              variant="outline"
              onPress={() => editor.setStep("types")}
            />
            <Button
              label={submitLabel}
              onPress={editor.submit}
              loading={isSubmitting}
              style={styles.grow}
            />
          </>
        )}
      </StickyFooter>

      <MealTypePicker.CreateSheet
        visible={editor.isCreatingMealType}
        options={editor.mealTypeOptions}
        onClose={() => editor.setIsCreatingMealType(false)}
        onCreate={editor.createMealType}
      />

      <FoodSheet
        visible={editor.foodPickerTarget !== null}
        onClose={() => editor.setFoodPickerTarget(null)}
        confirmLabel={
          editor.foodPickerTarget?.recipeKey
            ? "Adicionar à receita"
            : "Adicionar à refeição"
        }
        onConfirm={editor.addFoodToTarget}
      />
    </View>
  )
}
