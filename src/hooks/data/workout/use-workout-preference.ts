import { useQuery } from "@tanstack/react-query"
import { keys } from "@/lib/query/keys"
import { workoutService } from "@/services/workout-service"

export const useWorkoutPreference = () =>
  useQuery({
    queryKey: keys.workouts.preference(),
    queryFn: workoutService.getPreference,
  })
