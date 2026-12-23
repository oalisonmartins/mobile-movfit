import { useQuery } from "@tanstack/react-query"
import { workoutController } from "@/application/controllers/workout-controller"
import { keys } from "@/application/lib/query/keys"

export function useGetWorkoutPreference() {
  return useQuery({
    queryKey: keys.workouts.preference(),
    queryFn: () => {
      return workoutController.getWorkoutPreference()
    },
  })
}
