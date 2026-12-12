import { useQuery } from "@tanstack/react-query"
import { GetWorkoutSetTypesService } from "@/infrastructure/http/services/set-type/get-workout-set-types-service"
import { keys } from "@/infrastructure/lib/query/keys"

export const useWorkoutSetTypes = () =>
  useQuery({
    queryKey: keys.workouts.setTypes(),
    queryFn: () => new GetWorkoutSetTypesService().execute(),
  })
