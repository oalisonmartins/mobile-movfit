import { useMutation } from "@tanstack/react-query"
import type { WorkoutPlanInput } from "@/domain/types/workout-plan-input"
import { CreateWorkoutPlanService } from "@/infrastructure/http/services/workout/create-workout-plan-service"
import { invalidate } from "@/infrastructure/lib/query/optimistic/workout"

export const useCreateWorkoutPlan = () =>
  useMutation({
    mutationFn: (input: WorkoutPlanInput) =>
      new CreateWorkoutPlanService().execute(input),
    onSuccess: invalidate,
  })
