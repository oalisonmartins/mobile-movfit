import { useMutation } from "@tanstack/react-query"
import { workoutController } from "@/application/controllers/workout-controller"
import { queryClient } from "@/application/lib/query/client"
import { keys } from "@/application/lib/query/keys"
import { rollback } from "@/application/lib/query/optimistic/rollback"
import {
  invalidate,
  markPlanActive,
} from "@/application/lib/query/optimistic/workout"

export function useActivateWorkoutPlan() {
  return useMutation({
    mutationFn: (input: string) => {
      return workoutController.activateWorkoutPlan(input)
    },
    onMutate: async (id: string) => {
      await queryClient.cancelQueries({ queryKey: keys.workouts.all() })
      return markPlanActive(id)
    },
    onError: (_error, _id, snapshot) => {
      rollback(snapshot)
    },
    onSettled: invalidate,
  })
}
