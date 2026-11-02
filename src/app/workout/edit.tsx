import { router } from "expo-router"
import { View } from "react-native"
import { toast } from "sonner-native"
import { ErrorState, ScreenSkeleton } from "@/components/Feedback"
import { BackHeader } from "@/components/Layout"
import { PlanEditor } from "@/components/workout/PlanEditor"
import { useTheme } from "@/contexts/theme"
import { useUpdateWorkoutPlan } from "@/hooks/mutations/workout/use-update-workout-plan"
import { useActiveWorkoutPlan } from "@/hooks/queries/workout/use-active-workout-plan"
import { useWorkoutPreference } from "@/hooks/queries/workout/use-workout-preference"
import { useWorkoutSetTypes } from "@/hooks/queries/workout/use-workout-set-types"
import type { WorkoutPlan } from "@/types/workout"
import type { WorkoutPlanSubmission } from "@/types/workout-plan-input"
import { buildUpdateWorkoutPlanInput } from "@/utils/workouts/build-update-workout-plan-input"
import { createDayDraftsFromPlan } from "@/utils/workouts/create-day-drafts-from-plan"

const SCREEN_TITLE = "Editar plano de treino"

export default function EditWorkoutScreen() {
  const { colors, sizes } = useTheme()
  const preference = useWorkoutPreference()
  const plan = useActiveWorkoutPlan()
  const updatePlan = useUpdateWorkoutPlan()
  const workoutSetTypes = useWorkoutSetTypes()

  const saveWorkoutPlan = (workoutPlan: WorkoutPlan, { input, days }: WorkoutPlanSubmission) => {
    updatePlan.mutate(
      { workoutPlanId: workoutPlan.id, workoutPlan: buildUpdateWorkoutPlanInput({ plan: workoutPlan, input, days }) },
      {
        onSuccess: () => {
          toast.success("Plano de treino atualizado")
          router.back()
        },
        onError: error => toast.error(error.message),
      },
    )
  }

  if (
    workoutSetTypes.isPending ||
    preference.isPending ||
    plan.isPending ||
    preference.isError ||
    plan.isError ||
    !plan.data
  ) {
    const error = preference.error ?? plan.error

    return (
      <View style={{ flex: 1, backgroundColor: colors.surface.background }}>
        <BackHeader title={SCREEN_TITLE} onBack={() => router.back()} />
        <View style={{ padding: sizes.screen.paddingX }}>
          {workoutSetTypes.isPending || preference.isPending || plan.isPending ? (
            <ScreenSkeleton />
          ) : (
            <ErrorState
              message={error?.message ?? "Você não tem um plano de treino ativo para editar"}
              onRetry={() => {
                preference.refetch()
                plan.refetch()
              }}
            />
          )}
        </View>
      </View>
    )
  }

  const activePlan = plan.data

  return (
    <PlanEditor
      title={SCREEN_TITLE}
      initialName={activePlan.name}
      initialDays={createDayDraftsFromPlan(activePlan, workoutSetTypes.data ?? [])}
      preference={preference.data}
      submitLabel="Salvar alterações"
      isSubmitting={updatePlan.isPending}
      onCancel={() => router.back()}
      onSubmit={submission => saveWorkoutPlan(activePlan, submission)}
    />
  )
}
