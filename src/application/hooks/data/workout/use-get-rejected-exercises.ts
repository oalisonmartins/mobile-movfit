import { useQuery } from "@tanstack/react-query"
import { rejectedExerciseController } from "@/application/controllers/rejected-exercise-controller"
import { keys } from "@/application/lib/query/keys"

export function useGetRejectedExercises() {
  return useQuery({
    queryKey: keys.workouts.rejectedExercises(),
    queryFn: () => {
      return rejectedExerciseController.getRejectedExercises()
    },
  })
}
