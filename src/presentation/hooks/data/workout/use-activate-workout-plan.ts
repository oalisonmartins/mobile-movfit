import { useMutation } from "@tanstack/react-query"
import { ActivateWorkoutPlanService } from "@/infrastructure/http/services/workout/activate-workout-plan-service"
import { queryClient } from "@/infrastructure/lib/query/client"
import { keys } from "@/infrastructure/lib/query/keys"
import { rollback } from "@/infrastructure/lib/query/optimistic/rollback"
import {
  invalidate,
  markPlanActive,
} from "@/infrastructure/lib/query/optimistic/workout"

export const useActivateWorkoutPlan = () =>
  useMutation({
    mutationFn: (input: string) =>
      new ActivateWorkoutPlanService().execute(input),
    onMutate: async (id: string) => {
      await queryClient.cancelQueries({ queryKey: keys.workouts.all() })
      return markPlanActive(id)
    },
    onError: (_error, _id, snapshot) => rollback(snapshot),
    onSettled: invalidate,
  })
