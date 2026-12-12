import { useQuery } from "@tanstack/react-query"
import { GetWorkoutPreferenceService } from "@/infrastructure/http/services/workout/get-workout-preference-service"
import { keys } from "@/infrastructure/lib/query/keys"

export const useWorkoutPreference = () =>
  useQuery({
    queryKey: keys.workouts.preference(),
    queryFn: () => new GetWorkoutPreferenceService().execute(),
  })
