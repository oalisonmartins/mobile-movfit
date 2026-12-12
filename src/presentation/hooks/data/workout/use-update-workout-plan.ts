import { useMutation } from "@tanstack/react-query"
import { UpdateWorkoutPlanService } from "@/infrastructure/http/services/workout/update-workout-plan-service"
import type { UpdateWorkoutPlanServiceInput } from "@/infrastructure/http/types/workout"
import { invalidate } from "@/infrastructure/lib/query/optimistic/workout"

export const useUpdateWorkoutPlan = () =>
  useMutation({
    mutationFn: (input: UpdateWorkoutPlanServiceInput) =>
      new UpdateWorkoutPlanService().execute(input),
    onSuccess: invalidate,
  })
