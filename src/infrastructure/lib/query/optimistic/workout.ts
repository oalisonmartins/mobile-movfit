import type { WorkoutPlan } from "@/domain/types/workout"
import { queryClient } from "../client"
import { keys } from "../keys"
import type { Snapshot } from "./types"

export const invalidate = () => {
  return Promise.all([
    queryClient.invalidateQueries({ queryKey: keys.workouts.all() }),
    queryClient.invalidateQueries({ queryKey: keys.users.all() }),
  ])
}

export const markPlanActive = (workoutPlanId: string): Snapshot => {
  const plansKey = keys.workouts.plans()
  const activeKey = keys.workouts.plan()
  const previousPlans = queryClient.getQueryData<WorkoutPlan[]>(plansKey)
  const previousActive = queryClient.getQueryData<WorkoutPlan | null>(activeKey)
  const nextActive =
    previousPlans?.find(plan => plan.id === workoutPlanId) ??
    queryClient.getQueryData<WorkoutPlan>(
      keys.workouts.planDetail(workoutPlanId),
    )

  queryClient.setQueryData<WorkoutPlan[]>(
    plansKey,
    previousPlans?.map(plan => ({
      ...plan,
      isActive: plan.id === workoutPlanId,
    })),
  )

  if (nextActive) {
    const activePlan: WorkoutPlan = { ...nextActive, isActive: true }

    queryClient.setQueryData<WorkoutPlan | null>(activeKey, activePlan)
  }

  return [
    [plansKey, previousPlans],
    [activeKey, previousActive],
  ]
}
