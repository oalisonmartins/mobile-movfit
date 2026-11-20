import { router } from "expo-router"
import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { toast } from "sonner-native"
import { ErrorState, ScreenSkeleton } from "@/components/common/Feedback"
import { BackHeader } from "@/components/common/Layout"
import { PlanEditor } from "@/components/screens/workout/PlanEditor"
import { useCreateWorkoutPlan } from "@/hooks/mutations/workout/use-create-workout-plan"
import { useWorkoutPreference } from "@/hooks/queries/workout/use-workout-preference"
import { useUnitSystem } from "@/hooks/use-unit-system"
import type { WorkoutPlanSubmission } from "@/types/workout-plan-input"
import { suggestWorkoutPlan } from "@/utils/workouts/suggest-workout-plan"

const SCREEN_TITLE = "Novo plano de treino"

export const NewWorkoutScreen = () => {
  const {
    theme: { colors, sizes },
  } = useUnistyles()
  const preference = useWorkoutPreference()
  const createPlan = useCreateWorkoutPlan()
  const { unitSystem } = useUnitSystem()

  const createWorkoutPlan = ({ input }: WorkoutPlanSubmission) => {
    createPlan.mutate(input, {
      onSuccess: () => {
        toast.success("Plano de treino criado!")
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
    <PlanEditor
      title={SCREEN_TITLE}
      initialName="Meu plano"
      initialDays={suggestWorkoutPlan(preference.data, unitSystem)}
      initialMode={
        preference.data.experienceLevel === "BEGINNER" ? "BASIC" : "ADVANCED"
      }
      preference={preference.data}
      submitLabel="Salvar plano"
      isSubmitting={createPlan.isPending}
      onCancel={() => router.back()}
      onSubmit={createWorkoutPlan}
    />
  )
}

export default NewWorkoutScreen
