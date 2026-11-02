import { type ReactNode, useRef, useState } from "react"
import { ScrollView, View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { toast } from "sonner-native"
import { AddButton } from "@/components/AddButton"
import { Button } from "@/components/Button"
import { DietBuilder } from "@/components/diet/DietBuilder"
import { MealTypePicker } from "@/components/diet/MealTypePicker"
import { FoodSheet } from "@/components/FoodSheet"
import { Input } from "@/components/Input"
import { BackHeader, StickyFooter } from "@/components/Layout"
import { Panel } from "@/components/Panel"
import { StatCard } from "@/components/StatCard"
import { Text } from "@/components/Text"
import { useTheme } from "@/contexts/theme"
import { useMealTypeOptions } from "@/hooks/use-meal-type-options"
import { useCustomMealTypes } from "@/stores/custom-meal-types"
import type { MealDraft } from "@/types/diet-draft"
import type { DietInput } from "@/types/diet-input"
import { buildDietInput } from "@/utils/diets/build-diet-input"
import { calculateFoodDraftCalories, calculateMealDraftCalories } from "@/utils/diets/calculate-meal-draft-calories"
import { validateDietDraft } from "@/utils/diets/validate-diet-draft"
import { maskClock } from "@/utils/masks/mask-clock"
import { formatNumber } from "@/utils/numbers/format-number"

type Step = "types" | "builder"

interface DietEditorProps {
  title: string
  initialName: string
  initialMeals: MealDraft[]
  initialTypeIds: string[]
  initialStep: Step
  mealsPerDay: number
  submitLabel: string
  isSubmitting: boolean
  notice?: ReactNode
  onCancel: () => void
  onSubmit: (input: DietInput) => void
}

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
}: DietEditorProps) => {
  const { colors, sizes, spacing } = useTheme()
  const insets = useSafeAreaInsets()
  const mealKeySequence = useRef(0)
  const [name, setName] = useState(initialName)
  const [meals, setMeals] = useState<MealDraft[]>(initialMeals)
  const [pickerMealKey, setPickerMealKey] = useState<string | null>(null)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [step, setStep] = useState<Step>(initialStep)
  const [selectedTypeIds, setSelectedTypeIds] = useState<string[]>(initialTypeIds)
  const [isCreatingMealType, setIsCreatingMealType] = useState(false)
  const mealTypeOptions = useMealTypeOptions()
  const addCustomMealType = useCustomMealTypes(state => state.add)
  const removeCustomMealType = useCustomMealTypes(state => state.remove)

  const createMealKey = () => {
    mealKeySequence.current += 1

    return `meal-${mealKeySequence.current}`
  }

  const toggleMealType = (typeId: string) => {
    setSelectedTypeIds(typeIds =>
      typeIds.includes(typeId) ? typeIds.filter(currentTypeId => currentTypeId !== typeId) : [...typeIds, typeId],
    )
  }

  const removeCustomMealTypeOption = (typeId: string) => {
    removeCustomMealType(typeId)
    setSelectedTypeIds(typeIds => typeIds.filter(currentTypeId => currentTypeId !== typeId))
  }

  const continueToBuilder = () => {
    const selectedOptions = mealTypeOptions.filter(option => selectedTypeIds.includes(option.id))

    setMeals(currentMeals => {
      const mealsFromTypes = selectedOptions.map(option => {
        const existingMeal = currentMeals.find(meal => meal.typeId === option.id)

        return (
          existingMeal ?? {
            key: createMealKey(),
            typeId: option.id,
            name: option.name,
            time: option.defaultTime,
            foods: [],
          }
        )
      })
      const mealsWithoutType = currentMeals.filter(meal => meal.typeId === undefined)

      return [...mealsFromTypes, ...mealsWithoutType].sort((first, second) => first.time.localeCompare(second.time))
    })
    setErrors({})
    setStep("builder")
  }

  const updateMeal = (mealKey: string, patch: Partial<MealDraft>) =>
    setMeals(currentMeals => currentMeals.map(meal => (meal.key === mealKey ? { ...meal, ...patch } : meal)))

  const removeMeal = (meal: MealDraft) => {
    setMeals(currentMeals => currentMeals.filter(currentMeal => currentMeal.key !== meal.key))

    if (meal.typeId) {
      setSelectedTypeIds(typeIds => typeIds.filter(typeId => typeId !== meal.typeId))
    }
  }

  const submit = () => {
    const nextErrors = validateDietDraft(meals)

    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      toast.error("Revise os campos destacados")
      return
    }

    onSubmit(buildDietInput({ name, meals }))
  }

  const totalCalories = meals.reduce((total, meal) => total + calculateMealDraftCalories(meal), 0)

  return (
    <View style={{ flex: 1, backgroundColor: colors.surface.background }}>
      <BackHeader
        title={step === "types" ? `${title} · Refeições` : `${title} · Alimentos`}
        onBack={() => (step === "builder" ? setStep("types") : onCancel())}
      />
      {step === "types" ? (
        <ScrollView
          contentContainerStyle={{
            padding: sizes.screen.paddingX,
            gap: sizes.screen.sectionGap,
            paddingBottom: sizes.screen.contentBottomWithFooter + insets.bottom,
          }}
        >
          <View style={{ gap: spacing[1] }}>
            <Text variant="sectionTitle" accessibilityRole="header">
              Quais refeições você faz?
            </Text>
            <Text variant="sm" tone="muted">
              Sua preferência é de {mealsPerDay} refeições por dia. Você ajusta horários e alimentos no próximo passo.
            </Text>
          </View>

          <View style={{ gap: spacing[2] }}>
            {mealTypeOptions.map(option => (
              <MealTypePicker.Option
                key={option.id}
                option={option}
                isSelected={selectedTypeIds.includes(option.id)}
                onToggle={() => toggleMealType(option.id)}
                onRemove={() => removeCustomMealTypeOption(option.id)}
              />
            ))}
          </View>

          <AddButton label="Criar outra refeição" onPress={() => setIsCreatingMealType(true)} />
        </ScrollView>
      ) : (
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{
            padding: sizes.screen.paddingX,
            gap: sizes.screen.sectionGap,
            paddingBottom: sizes.screen.contentBottomWithFooter + insets.bottom,
          }}
        >
          {notice}

          <Input
            label="Nome da dieta"
            placeholder="Ex.: Cutting de verão"
            hint="Opcional"
            value={name}
            onChangeText={setName}
            maxLength={60}
          />

          <View style={{ flexDirection: "row", gap: spacing[2.5] }}>
            <StatCard label="Total planejado" value={formatNumber(totalCalories)} unit="kcal" sub="por dia" />
            <StatCard label="Refeições" value={formatNumber(meals.length)} sub={`Preferência: ${mealsPerDay}`} />
          </View>

          {meals.map((meal, mealIndex) => {
            const mealTitle = meal.name.trim() || `Refeição ${mealIndex + 1}`

            return (
              <Panel.Root key={meal.key}>
                <DietBuilder.MealHeader
                  title={mealTitle}
                  time={meal.time}
                  calories={calculateMealDraftCalories(meal)}
                  onRemove={() => removeMeal(meal)}
                />

                <View style={{ width: "50%" }}>
                  <Input
                    label="Horário"
                    placeholder="07:00"
                    keyboardType="number-pad"
                    value={meal.time}
                    onChangeText={text => updateMeal(meal.key, { time: maskClock(text) })}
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
                          updateMeal(meal.key, {
                            foods: meal.foods.filter(currentFood => currentFood.foodId !== food.foodId),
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

                <DietBuilder.AddFoodLink mealName={mealTitle} onPress={() => setPickerMealKey(meal.key)} />
              </Panel.Root>
            )
          })}

          {errors.meals ? (
            <Text variant="caption" tone="danger">
              {errors.meals}
            </Text>
          ) : null}

          <AddButton label="Escolher refeições" onPress={() => setStep("types")} />
        </ScrollView>
      )}

      <StickyFooter>
        {step === "types" ? (
          <Button
            label={selectedTypeIds.length ? `Continuar com ${selectedTypeIds.length}` : "Selecione ao menos uma"}
            disabled={!selectedTypeIds.length && !meals.some(meal => meal.typeId === undefined)}
            onPress={continueToBuilder}
            style={{ flex: 1 }}
          />
        ) : (
          <>
            <Button label="Refeições" variant="outline" onPress={() => setStep("types")} />
            <Button label={submitLabel} onPress={submit} loading={isSubmitting} style={{ flex: 1 }} />
          </>
        )}
      </StickyFooter>

      <MealTypePicker.CreateSheet
        visible={isCreatingMealType}
        options={mealTypeOptions}
        onClose={() => setIsCreatingMealType(false)}
        onCreate={input => {
          const createdMealType = addCustomMealType(input)

          setSelectedTypeIds(typeIds => [...typeIds, createdMealType.id])
          setIsCreatingMealType(false)
        }}
      />

      <FoodSheet
        visible={pickerMealKey !== null}
        onClose={() => setPickerMealKey(null)}
        confirmLabel="Adicionar à refeição"
        onConfirm={({ food, grams }) => {
          const meal = meals.find(currentMeal => currentMeal.key === pickerMealKey)

          if (meal) {
            if (meal.foods.some(currentFood => currentFood.foodId === food.id)) {
              toast.error("Esse alimento já está nesta refeição")
              return
            }

            updateMeal(meal.key, {
              foods: [
                ...meal.foods,
                { foodId: food.id, name: food.name, grams, caloriesPer100g: food.macros.caloriesPer100g },
              ],
            })
          }

          setPickerMealKey(null)
        }}
      />
    </View>
  )
}
