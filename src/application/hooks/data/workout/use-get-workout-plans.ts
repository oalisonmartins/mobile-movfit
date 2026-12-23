import { useQuery } from "@tanstack/react-query"
import { workoutController } from "@/application/controllers/workout-controller"
import { keys } from "@/application/lib/query/keys"

export function useGetWorkoutPlans() {
  return useQuery({
    queryKey: keys.workouts.plans(),
    queryFn: () => {
      return workoutController.getWorkoutPlans()
    },
  })
}
