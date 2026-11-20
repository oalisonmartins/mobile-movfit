import { router } from "expo-router"
import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { toast } from "sonner-native"
import { ErrorState, ScreenSkeleton } from "@/components/common/Feedback"
import { BackHeader } from "@/components/common/Layout"
import { DietEditor } from "@/components/screens/diet/DietEditor"
import { useUpdateDiet } from "@/hooks/mutations/diet/use-update-diet"
import { useActiveDiet } from "@/hooks/queries/diet/use-active-diet"
import { useDietMeals } from "@/hooks/queries/diet/use-diet-meals"
import { useDietPreference } from "@/hooks/queries/diet/use-diet-preference"
import { useMealTypeOptions } from "@/hooks/use-meal-type-options"
import { useUnitSystem } from "@/hooks/use-unit-system"
import type { DietInput } from "@/types/diet-input"
import { createMealDraftsFromDiet } from "@/utils/diets/create-meal-drafts-from-diet"

const SCREEN_TITLE = "Editar dieta"

export const EditDietScreen = () => {
  const {
    theme: { colors, sizes },
  } = useUnistyles()
  const preference = useDietPreference()
  const diet = useActiveDiet()
  const dietMeals = useDietMeals(diet.data?.id ?? "")
  const updateDiet = useUpdateDiet()
  const mealTypeOptions = useMealTypeOptions()
  const { unitSystem } = useUnitSystem()

  const saveDiet = (dietId: string, input: DietInput) => {
    updateDiet.mutate(
      { dietId, diet: input },
      {
        onSuccess: () => {
          toast.success("Dieta atualizada")
          router.back()
        },
        onError: error => toast.error(error.message),
      },
    )
  }

  if (
    preference.isPending ||
    diet.isPending ||
    dietMeals.isLoading ||
    preference.isError ||
    diet.isError ||
    !diet.data
  ) {
    const error = preference.error ?? diet.error

    return (
      <View style={{ flex: 1, backgroundColor: colors.surface.background }}>
        <BackHeader title={SCREEN_TITLE} onBack={() => router.back()} />
        <View style={{ padding: sizes.screen.paddingX }}>
          {preference.isPending || diet.isPending || dietMeals.isLoading ? (
            <ScreenSkeleton />
          ) : (
            <ErrorState
              message={
                error?.message ?? "Você não tem uma dieta ativa para editar"
              }
              onRetry={() => {
                preference.refetch()
                diet.refetch()
                dietMeals.refetch()
              }}
            />
          )}
        </View>
      </View>
    )
  }

  const activeDiet = diet.data
  const initialMeals = createMealDraftsFromDiet({
    meals: dietMeals.data ?? [],
    mealTypeOptions,
    unitSystem,
  })

  return (
    <DietEditor
      title={SCREEN_TITLE}
      initialName={activeDiet.name ?? ""}
      initialMeals={initialMeals}
      initialTypeIds={initialMeals
        .map(meal => meal.typeId)
        .filter(typeId => typeId !== undefined)}
      initialStep="builder"
      mealsPerDay={preference.data.mealsPerDay}
      submitLabel="Salvar alterações"
      isSubmitting={updateDiet.isPending}
      onCancel={() => router.back()}
      onSubmit={input => saveDiet(activeDiet.id, input)}
    />
  )
}

export default EditDietScreen
