import { useQuery } from "@tanstack/react-query"
import { workoutController } from "@/application/controllers/workout-controller"
import { keys } from "@/application/lib/query/keys"
import { isUuid } from "@/shared/helpers/is-uuid"

interface UseGetWorkoutPlanStreakInput {
  workoutPlanId: string
  from?: string
  to?: string
  enabled?: boolean
}

export function useGetWorkoutPlanStreak({
  workoutPlanId,
  from,
  to,
  enabled = true,
}: UseGetWorkoutPlanStreakInput) {
  return useQuery({
    queryKey: keys.workouts.streak(workoutPlanId, from, to),
    enabled: enabled && isUuid(workoutPlanId),
    queryFn: () => {
      return workoutController.getWorkoutPlanStreak({
        workoutPlanId,
        from,
        to,
      })
    },
  })
}
