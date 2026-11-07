import type { ReactNode } from "react"
import { ScrollView, View } from "react-native"
import { AddButton } from "@/components/common/AddButton"
import { Input } from "@/components/common/Input"
import { StatCard } from "@/components/common/StatCard"
import { Text } from "@/components/common/Text"
import { formatNumber } from "@/utils/numbers/format-number"
import { MealPanel } from "./MealPanel"
import { useDietEditorStyles } from "./styles"
import type { useDietEditor } from "./use-diet-editor"

type Editor = ReturnType<typeof useDietEditor>

type Props = {
  editor: Editor
  mealsPerDay: number
  notice?: ReactNode
}

export const BuilderStep = ({ editor, mealsPerDay, notice }: Props) => {
  const styles = useDietEditorStyles()

  return (
    <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.content}>
      {notice}

      <Input
        label="Nome da dieta"
        placeholder="Ex.: Cutting de verão"
        hint="Opcional"
        value={editor.name}
        onChangeText={editor.setName}
        maxLength={60}
      />

      <View style={styles.totals}>
        <StatCard label="Total planejado" value={formatNumber(editor.totalCalories)} unit="kcal" sub="por dia" />
        <StatCard label="Refeições" value={formatNumber(editor.meals.length)} sub={`Preferência: ${mealsPerDay}`} />
      </View>

      {editor.meals.map((meal, mealIndex) => (
        <MealPanel
          key={meal.key}
          meal={meal}
          title={meal.name.trim() || `Refeição ${mealIndex + 1}`}
          errors={editor.errors}
          onUpdateMeal={editor.updateMeal}
          onRemoveMeal={editor.removeMeal}
          onUpdateRecipe={editor.updateRecipe}
          onAddRecipe={editor.addRecipe}
          onRemoveRecipe={editor.removeRecipe}
          onPickFood={editor.setFoodPickerTarget}
        />
      ))}

      {editor.errors.meals ? (
        <Text variant="caption" tone="danger">
          {editor.errors.meals}
        </Text>
      ) : null}

      <AddButton label="Escolher refeições" onPress={() => editor.setStep("types")} />
    </ScrollView>
  )
}
