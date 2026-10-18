import { router } from "expo-router"
import { Plus, Trash2, X } from "lucide-react-native"
import { useEffect, useState } from "react"
import { Pressable, ScrollView, View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { toast } from "sonner-native"
import { Button } from "@/components/Button"
import { ErrorState, InfoNote, ScreenSkeleton } from "@/components/Feedback"
import { FoodSheet } from "@/components/FoodSheet"
import { Field, SingleChoice, TextField } from "@/components/Inputs"
import { BackHeader, Panel, StickyFooter } from "@/components/Layout"
import { Text } from "@/components/Text"
import { DIET_GOAL_OPTIONS } from "@/constants/options"
import { useTheme } from "@/contexts/theme"
import type { DietGoal } from "@/enums/diet"
import { useCreateDiet } from "@/hooks/mutations/diet/use-create-diet"
import { useUpdateDietPreference } from "@/hooks/mutations/diet/use-update-diet-preference"
import { useDietPreference } from "@/hooks/queries/diet/use-diet-preference"
import type { Food } from "@/types/diet"
import { isValidClock } from "@/utils/dates/is-valid-clock"
import { parseClockToSeconds } from "@/utils/dates/parse-clock-to-seconds"
import { maskClock } from "@/utils/masks/mask-clock"
import { getDefaultMeals } from "@/utils/meals/get-default-meals"
import { formatNumber } from "@/utils/numbers/format-number"

interface MealDraft {
  key: string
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
  const updateDietPreference = useUpdateDietPreference()
  const [name, setName] = useState("")
  const [goal, setGoal] = useState<DietGoal>()
  const [meals, setMeals] = useState<MealDraft[]>([])
  const [picker, setPicker] = useState<string | null>(null)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (!preference.data || meals.length) return
    setGoal(preference.data.goal)
    setMeals(getDefaultMeals(preference.data.mealsPerDay).map(m => ({ key: newKey(), ...m, foods: [] })))
  }, [preference.data, meals.length])

  const update = (key: string, patch: Partial<MealDraft>) =>
    setMeals(ms => ms.map(m => (m.key === key ? { ...m, ...patch } : m)))

  const validate = () => {
    const e: Record<string, string> = {}
    if (!goal) e.goal = "Selecione um objetivo"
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
    if (!validate() || !goal) {
      toast.error("Revise os campos destacados")
      return
    }

    setSaving(true)

    try {
      if (preference.data?.generationType !== "MANUAL")
        await updateDietPreference.mutateAsync({ generationType: "MANUAL" })

      await createDiet({
        ...(name.trim() ? { name: name.trim() } : {}),
        goal,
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
      <BackHeader title="Nova dieta" onBack={() => router.back()} />
      {preference.isPending ? (
        <View style={{ padding: sizes.screen.paddingX }}>
          <ScreenSkeleton />
        </View>
      ) : preference.isError ? (
        <View style={{ padding: sizes.screen.paddingX }}>
          <ErrorState message={preference.error.message} onRetry={() => preference.refetch()} />
        </View>
      ) : (
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{
            padding: sizes.screen.paddingX,
            gap: sizes.screen.sectionGap,
            paddingBottom: sizes.screen.contentBottomWithFooter + insets.bottom,
          }}
        >
          <TextField
            label="Nome da dieta"
            placeholder="Ex.: Cutting de verão"
            hint="Opcional"
            value={name}
            onChangeText={setName}
            maxLength={60}
          />
          <Field label="Objetivo" error={errors.goal}>
            <SingleChoice options={DIET_GOAL_OPTIONS} value={goal} onChange={setGoal} />
          </Field>
          <InfoNote>Total planejado: {formatNumber(totalKcal)} kcal por dia.</InfoNote>

          {meals.map((meal, index) => (
            <Panel key={meal.key}>
              <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
                <Text variant="panelTitle">Refeição {index + 1}</Text>
                <Pressable
                  onPress={() => setMeals(ms => ms.filter(m => m.key !== meal.key))}
                  accessibilityRole="button"
                  accessibilityLabel={`Remover refeição ${index + 1}`}
                  style={{
                    width: sizes.minTouch,
                    height: sizes.minTouch,
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Trash2 size={sizes.icon.md} color={colors.text.danger} />
                </Pressable>
              </View>
              <View style={{ flexDirection: "row", gap: spacing[3] }}>
                <View style={{ flex: 2 }}>
                  <TextField
                    label="Nome"
                    value={meal.name}
                    onChangeText={t => update(meal.key, { name: t })}
                    error={errors[`${meal.key}.name`]}
                  />
                </View>
                <View style={{ flex: 1 }}>
                  <TextField
                    label="Horário"
                    placeholder="07:00"
                    keyboardType="number-pad"
                    value={meal.time}
                    onChangeText={t => update(meal.key, { time: maskClock(t) })}
                    error={errors[`${meal.key}.time`]}
                    maxLength={5}
                  />
                </View>
              </View>
              {meal.foods.map(f => (
                <View
                  key={f.food.id}
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    gap: spacing[2],
                    paddingVertical: spacing[1],
                  }}
                >
                  <View style={{ flex: 1 }}>
                    <Text variant="bodyStrong" numberOfLines={1}>
                      {f.food.name}
                    </Text>
                    <Text variant="caption" tone="muted">
                      {f.grams} g · {formatNumber((f.food.macros.caloriesPer100g * f.grams) / 100)} kcal
                    </Text>
                  </View>
                  <Pressable
                    onPress={() => update(meal.key, { foods: meal.foods.filter(x => x.food.id !== f.food.id) })}
                    accessibilityRole="button"
                    accessibilityLabel={`Remover ${f.food.name}`}
                    style={{
                      width: sizes.minTouch,
                      height: sizes.minTouch,
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <X size={sizes.icon.md} color={colors.text.muted} />
                  </Pressable>
                </View>
              ))}
              {errors[`${meal.key}.foods`] ? (
                <Text variant="caption" tone="danger">
                  {errors[`${meal.key}.foods`]}
                </Text>
              ) : null}
              <Button
                label="Adicionar alimento"
                icon={Plus}
                variant="outline"
                size="sm"
                onPress={() => setPicker(meal.key)}
              />
            </Panel>
          ))}
          {errors.meals ? (
            <Text variant="caption" tone="danger">
              {errors.meals}
            </Text>
          ) : null}
          <Button
            label="Adicionar refeição"
            icon={Plus}
            variant="ghost"
            onPress={() => setMeals(ms => [...ms, { key: newKey(), name: "", time: "", foods: [] }])}
          />
        </ScrollView>
      )}

      <StickyFooter>
        <Button label="Cancelar" variant="outline" onPress={() => router.back()} />
        <Button label="Salvar dieta" onPress={submit} loading={saving} style={{ flex: 1 }} />
      </StickyFooter>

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
