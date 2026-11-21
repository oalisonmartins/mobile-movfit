import { useQuery } from "@tanstack/react-query"
import { keys } from "@/lib/query/keys"
import { setTypeService } from "@/services/set-type-service"

export const useWorkoutSetTypes = () =>
  useQuery({
    queryKey: keys.workouts.setTypes(),
    queryFn: setTypeService.getAll,
  })
