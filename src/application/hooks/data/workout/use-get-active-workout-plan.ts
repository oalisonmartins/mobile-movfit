import { useQuery } from "@tanstack/react-query"
import { workoutController } from "@/application/controllers/workout-controller"
import { keys } from "@/application/lib/query/keys"

export function useGetActiveWorkoutPlan() {
  return useQuery({
    queryKey: keys.workouts.plan(),
    queryFn: () => {
      return workoutController.getActiveWorkoutPlan()
    },
  })
}
