import { useQuery } from "@tanstack/react-query"
import { setTypeController } from "@/application/controllers/set-type-controller"
import { keys } from "@/application/lib/query/keys"

export function useGetWorkoutSetTypes() {
  return useQuery({
    queryKey: keys.workouts.setTypes(),
    queryFn: () => {
      return setTypeController.getWorkoutSetTypes()
    },
  })
}
