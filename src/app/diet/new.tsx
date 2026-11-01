import { router } from "expo-router"
import { useEffect, useState } from "react"
import { ScrollView, View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { toast } from "sonner-native"
import { AddButton } from "@/components/AddButton"
import { Button } from "@/components/Button"
import { DietBuilder } from "@/components/diet/DietBuilder"
import { MealTypePicker } from "@/components/diet/MealTypePicker"
import { ErrorState, ScreenSkeleton } from "@/components/Feedback"
import { FoodSheet } from "@/components/FoodSheet"
import { Input } from "@/components/Input"
import { BackHeader, StickyFooter } from "@/components/Layout"
import { Panel } from "@/components/Panel"
import { StatCard } from "@/components/StatCard"
import { Text } from "@/components/Text"
import { useTheme } from "@/contexts/theme"
import { useCreateDiet } from "@/hooks/mutations/diet/use-create-diet"
import { useDietPreference } from "@/hooks/queries/diet/use-diet-preference"
import { useMealTypeOptions } from "@/hooks/use-meal-type-options"
import { useCustomMealTypes } from "@/stores/custom-meal-types"
import type { Food } from "@/types/diet"
import { isValidClock } from "@/utils/dates/is-valid-clock"
import { parseClockToSeconds } from "@/utils/dates/parse-clock-to-seconds"
import { maskClock } from "@/utils/masks/mask-clock"
import { getSuggestedMealTypeIds } from "@/utils/meals/get-suggested-meal-type-ids"
import { formatNumber } from "@/utils/numbers/format-number"

type Step = "types" | "builder"

interface MealDraft {
  key: string
  typeId?: string
  name: string
  time: string
  foods: { food: Food; grams: number }[]
}

let seq = 0
const newKey = () => `meal-${++seq}`

export default function NewDietScreen() {
  const { colors, sizes, spacing } = useTheme()
  const insets = useSafeAreaInsets()
  const preference = useDietPreference()
  const { mutateAsync: createDiet } = useCreateDiet()
  const [name, setName] = useState("")
  const [meals, setMeals] = useState<MealDraft[]>([])
  const [picker, setPicker] = useState<string | null>(null)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [saving, setSaving] = useState(false)
  const [step, setStep] = useState<Step>("types")
  const [selectedTypeIds, setSelectedTypeIds] = useState<string[]>([])
  const [hasSuggestedTypes, setHasSuggestedTypes] = useState(false)
  const [isCreatingMealType, setIsCreatingMealType] = useState(false)
  const mealTypeOptions = useMealTypeOptions()
  const addCustomMealType = useCustomMealTypes(state => state.add)
  const removeCustomMealType = useCustomMealTypes(state => state.remove)

  useEffect(() => {
    if (!preference.data || hasSuggestedTypes) {
      return
    }

    setSelectedTypeIds(getSuggestedMealTypeIds({ mealsPerDay: preference.data.mealsPerDay, options: mealTypeOptions }))
    setHasSuggestedTypes(true)
  }, [preference.data, hasSuggestedTypes, mealTypeOptions])

  const toggleMealType = (typeId: string) => {
    setSelectedTypeIds(ids => (ids.includes(typeId) ? ids.filter(id => id !== typeId) : [...ids, typeId]))
  }

  const removeCustomMealTypeOption = (typeId: string) => {
    removeCustomMealType(typeId)
    setSelectedTypeIds(ids => ids.filter(id => id !== typeId))
  }

  const continueToBuilder = () => {
    const selectedOptions = mealTypeOptions
      .filter(option => selectedTypeIds.includes(option.id))
      .sort((first, second) => first.defaultTime.localeCompare(second.defaultTime))

    setMeals(currentMeals => {
      const mealsFromTypes = selectedOptions.map(option => {
        const existing = currentMeals.find(meal => meal.typeId === option.id)

        return existing ?? { key: newKey(), typeId: option.id, name: option.name, time: option.defaultTime, foods: [] }
      })

      return mealsFromTypes
    })
    setErrors({})
    setStep("builder")
  }

  const update = (key: string, patch: Partial<MealDraft>) =>
    setMeals(ms => ms.map(m => (m.key === key ? { ...m, ...patch } : m)))

  const validate = () => {
    const e: Record<string, string> = {}
    if (!meals.length) e.meals = "Adicione ao menos uma refeição"
    const times = meals.map(m => m.time)
    for (const m of meals) {
      if (m.name.trim().length < 3) e[`${m.key}.name`] = "Nome com ao menos 3 caracteres"
      if (!isValidClock(m.time)) e[`${m.key}.time`] = "Horário inválido"
      else if (times.indexOf(m.time) !== times.lastIndexOf(m.time)) e[`${m.key}.time`] = "Horário repetido"
      if (!m.foods.length) e[`${m.key}.foods`] = "Adicione ao menos um alimento"
    }
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const submit = async () => {
    if (!validate()) {
      toast.error("Revise os campos destacados")
      return
    }

    setSaving(true)

    try {
      await createDiet({
        ...(name.trim() ? { name: name.trim() } : {}),
        meals: meals.map(m => ({
          name: m.name.trim(),
          scheduledTimeInSeconds: parseClockToSeconds(m.time),
          foods: m.foods.map(f => ({ foodId: f.food.id, amountInGrams: f.grams })),
        })),
      })
      toast.success("Dieta criada!")
      router.back()
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Não foi possível criar a dieta")
    } finally {
      setSaving(false)
    }
  }

  const totalKcal = meals.reduce(
    (s, m) => s + m.foods.reduce((a, f) => a + (f.food.macros.caloriesPer100g * f.grams) / 100, 0),
    0,
  )

  return (
    <View style={{ flex: 1, backgroundColor: colors.surface.background }}>
      <BackHeader
        title={step === "types" ? "Nova dieta · Refeições" : "Nova dieta · Alimentos"}
        onBack={() => (step === "builder" ? setStep("types") : router.back())}
      />
      {preference.isPending ? (
        <View style={{ padding: sizes.screen.paddingX }}>
          <ScreenSkeleton />
        </View>
      ) : preference.isError ? (
        <View style={{ padding: sizes.screen.paddingX }}>
          <ErrorState message={preference.error.message} onRetry={() => preference.refetch()} />
        </View>
      ) : step === "types" ? (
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
              Marcamos {preference.data?.mealsPerDay ?? ""} sugestões pela sua preferência. Você ajusta horários e
              alimentos no próximo passo.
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
          <Input
            label="Nome da dieta"
            placeholder="Ex.: Cutting de verão"
            hint="Opcional"
            value={name}
            onChangeText={setName}
            maxLength={60}
          />

          <View style={{ flexDirection: "row", gap: spacing[2.5] }}>
            <StatCard label="Total planejado" value={formatNumber(totalKcal)} unit="kcal" sub="por dia" />
            <StatCard
              label="Refeições"
              value={formatNumber(meals.length)}
              sub={preference.data ? `Preferência: ${preference.data.mealsPerDay}` : undefined}
            />
          </View>

          {meals.map((meal, index) => {
            const mealTitle = meal.name.trim() || `Refeição ${index + 1}`
            const mealCalories = meal.foods.reduce(
              (total, item) => total + (item.food.macros.caloriesPer100g * item.grams) / 100,
              0,
            )

            return (
              <Panel.Container key={meal.key}>
                <DietBuilder.MealHeader
                  title={mealTitle}
                  time={meal.time}
                  calories={mealCalories}
                  onRemove={() => setMeals(ms => ms.filter(m => m.key !== meal.key))}
                />

                <View style={{ width: "50%" }}>
                  <Input
                    label="Horário"
                    placeholder="07:00"
                    keyboardType="number-pad"
                    value={meal.time}
                    onChangeText={t => update(meal.key, { time: maskClock(t) })}
                    error={errors[`${meal.key}.time`]}
                    maxLength={5}
                  />
                </View>

                {meal.foods.length > 0 && (
                  <View>
                    {meal.foods.map((item, foodIndex) => (
                      <DietBuilder.FoodRow
                        key={item.food.id}
                        name={item.food.name}
                        grams={item.grams}
                        calories={(item.food.macros.caloriesPer100g * item.grams) / 100}
                        isFirst={foodIndex === 0}
                        onRemove={() => update(meal.key, { foods: meal.foods.filter(x => x.food.id !== item.food.id) })}
                      />
                    ))}
                  </View>
                )}

                {errors[`${meal.key}.foods`] ? (
                  <Text variant="caption" tone="danger">
                    {errors[`${meal.key}.foods`]}
                  </Text>
                ) : null}

                <DietBuilder.AddFoodLink mealName={mealTitle} onPress={() => setPicker(meal.key)} />
              </Panel.Container>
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
            disabled={!selectedTypeIds.length}
            onPress={continueToBuilder}
            style={{ flex: 1 }}
          />
        ) : (
          <>
            <Button label="Refeições" variant="outline" onPress={() => setStep("types")} />
            <Button label="Salvar dieta" onPress={submit} loading={saving} style={{ flex: 1 }} />
          </>
        )}
      </StickyFooter>

      <MealTypePicker.CreateSheet
        visible={isCreatingMealType}
        options={mealTypeOptions}
        onClose={() => setIsCreatingMealType(false)}
        onCreate={input => {
          const created = addCustomMealType(input)

          setSelectedTypeIds(ids => [...ids, created.id])
          setIsCreatingMealType(false)
        }}
      />

      <FoodSheet
        visible={picker !== null}
        onClose={() => setPicker(null)}
        confirmLabel="Adicionar à refeição"
        onConfirm={({ food, grams }) => {
          const meal = meals.find(m => m.key === picker)
          if (meal) {
            if (meal.foods.some(f => f.food.id === food.id)) {
              toast.error("Esse alimento já está nesta refeição")
              return
            }
            update(meal.key, { foods: [...meal.foods, { food, grams }] })
          }
          setPicker(null)
        }}
      />
    </View>
  )
}
