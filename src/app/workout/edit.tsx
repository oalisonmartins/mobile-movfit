import { router } from "expo-router"
import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { toast } from "sonner-native"
import { ErrorState, ScreenSkeleton } from "@/components/common/Feedback"
import { BackHeader } from "@/components/common/Layout"
import { PlanEditor } from "@/components/screens/workout/PlanEditor"
import { useUpdateWorkoutPlan } from "@/hooks/mutations/workout/use-update-workout-plan"
import { useActiveWorkoutPlan } from "@/hooks/queries/workout/use-active-workout-plan"
import { useWorkoutPlanDays } from "@/hooks/queries/workout/use-workout-plan-days"
import { useWorkoutPreference } from "@/hooks/queries/workout/use-workout-preference"
import { useWorkoutSetTypes } from "@/hooks/queries/workout/use-workout-set-types"
import { useUnitSystem } from "@/hooks/use-unit-system"
import type { WorkoutDay, WorkoutPlan } from "@/types/workout"
import type { WorkoutPlanSubmission } from "@/types/workout-plan-input"
import { buildUpdateWorkoutPlanInput } from "@/utils/workouts/build-update-workout-plan-input"
import { createDayDraftsFromPlan } from "@/utils/workouts/create-day-drafts-from-plan"

const SCREEN_TITLE = "Editar plano de treino"

export const EditWorkoutScreen = () => {
  const {
    theme: { colors, sizes },
  } = useUnistyles()
  const preference = useWorkoutPreference()
  const plan = useActiveWorkoutPlan()
  const planDays = useWorkoutPlanDays(plan.data?.id ?? "")
  const updatePlan = useUpdateWorkoutPlan()
  const workoutSetTypes = useWorkoutSetTypes()
  const { unitSystem } = useUnitSystem()

  const saveWorkoutPlan = (
    workoutPlan: WorkoutPlan,
    planWorkoutDays: WorkoutDay[],
    { input, days }: WorkoutPlanSubmission,
  ) => {
    updatePlan.mutate(
      {
        workoutPlanId: workoutPlan.id,
        workoutPlan: buildUpdateWorkoutPlanInput({
          planWorkoutDays,
          input,
          days,
        }),
      },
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
    plan.isLoading ||
    planDays.isLoading ||
    preference.isError ||
    plan.isError ||
    planDays.isError ||
    !plan.data ||
    !planDays.data
  ) {
    const error = preference.error ?? plan.error ?? planDays.error

    return (
      <View style={{ flex: 1, backgroundColor: colors.surface.background }}>
        <BackHeader title={SCREEN_TITLE} onBack={() => router.back()} />
        <View style={{ padding: sizes.screen.paddingX }}>
          {workoutSetTypes.isPending ||
          preference.isPending ||
          plan.isLoading ||
          planDays.isLoading ? (
            <ScreenSkeleton />
          ) : (
            <ErrorState
              message={
                error?.message ??
                "Você não tem um plano de treino ativo para editar"
              }
              onRetry={() => {
                preference.refetch()
                plan.refetch()
                planDays.refetch()
              }}
            />
          )}
        </View>
      </View>
    )
  }

  const activePlan = plan.data
  const activePlanDays = planDays.data

  return (
    <PlanEditor
      title={SCREEN_TITLE}
      initialName={activePlan.name}
      initialDays={createDayDraftsFromPlan(
        activePlanDays,
        workoutSetTypes.data ?? [],
        unitSystem,
      )}
      initialMode={activePlan.mode}
      hasSavedMode
      preference={preference.data}
      submitLabel="Salvar alterações"
      isSubmitting={updatePlan.isPending}
      onCancel={() => router.back()}
      onSubmit={submission =>
        saveWorkoutPlan(activePlan, activePlanDays, submission)
      }
    />
  )
}

export default EditWorkoutScreen
