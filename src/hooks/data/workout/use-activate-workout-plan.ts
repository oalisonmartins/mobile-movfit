import { useMutation } from "@tanstack/react-query"
import { queryClient } from "@/lib/query/client"
import { keys } from "@/lib/query/keys"
import { rollback } from "@/lib/query/optimistic/rollback"
import { invalidate, markPlanActive } from "@/lib/query/optimistic/workout"
import { workoutService } from "@/services/workout-service"

export const useActivateWorkoutPlan = () =>
  useMutation({
    mutationFn: workoutService.activatePlan,
    onMutate: async (id: string) => {
      await queryClient.cancelQueries({ queryKey: keys.workouts.all() })
      return markPlanActive(id)
    },
    onError: (_error, _id, snapshot) => rollback(snapshot),
    onSettled: invalidate,
  })
