import { useQuery } from "@tanstack/react-query"
import { GetRejectedExercisesService } from "@/infrastructure/http/services/rejected-exercise/get-rejected-exercises-service"
import { keys } from "@/infrastructure/lib/query/keys"

export const useRejectedExercises = () =>
  useQuery({
    queryKey: keys.workouts.rejectedExercises(),
    queryFn: () => new GetRejectedExercisesService().execute(),
  })
