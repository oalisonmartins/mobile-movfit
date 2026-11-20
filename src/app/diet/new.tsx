import { router } from "expo-router"
import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { toast } from "sonner-native"
import { ErrorState, ScreenSkeleton } from "@/components/common/Feedback"
import { BackHeader } from "@/components/common/Layout"
import { DietEditor } from "@/components/screens/diet/DietEditor"
import { useCreateDiet } from "@/hooks/mutations/diet/use-create-diet"
import { useDietPreference } from "@/hooks/queries/diet/use-diet-preference"
import { useMealTypeOptions } from "@/hooks/use-meal-type-options"
import type { DietInput } from "@/types/diet-input"
import { getSuggestedMealTypeIds } from "@/utils/meals/get-suggested-meal-type-ids"

const SCREEN_TITLE = "Nova dieta"

export const NewDietScreen = () => {
  const {
    theme: { colors, sizes },
  } = useUnistyles()
  const preference = useDietPreference()
  const createDiet = useCreateDiet()
  const mealTypeOptions = useMealTypeOptions()

  const saveDiet = (input: DietInput) => {
    createDiet.mutate(input, {
      onSuccess: () => {
        toast.success("Dieta criada!")
        router.back()
      },
      onError: error => toast.error(error.message),
    })
  }

  if (preference.isPending || preference.isError) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.surface.background }}>
        <BackHeader title={SCREEN_TITLE} onBack={() => router.back()} />
        <View style={{ padding: sizes.screen.paddingX }}>
          {preference.isPending ? (
            <ScreenSkeleton />
          ) : (
            <ErrorState
              message={preference.error.message}
              onRetry={() => preference.refetch()}
            />
          )}
        </View>
      </View>
    )
  }

  return (
    <DietEditor
      title={SCREEN_TITLE}
      initialName=""
      initialMeals={[]}
      initialTypeIds={getSuggestedMealTypeIds({
        mealsPerDay: preference.data.mealsPerDay,
        options: mealTypeOptions,
      })}
      initialStep="types"
      mealsPerDay={preference.data.mealsPerDay}
      submitLabel="Salvar dieta"
      isSubmitting={createDiet.isPending}
      onCancel={() => router.back()}
      onSubmit={saveDiet}
    />
  )
}

export default NewDietScreen
