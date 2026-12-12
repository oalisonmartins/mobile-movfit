import { useMutation } from "@tanstack/react-query"
import type { WorkoutSetType } from "@/domain/types/set-type"
import { CreateWorkoutSetTypeService } from "@/infrastructure/http/services/set-type/create-workout-set-type-service"
import type { CreateWorkoutSetTypeInput } from "@/infrastructure/http/types/set-type"
import { queryClient } from "@/infrastructure/lib/query/client"
import { keys } from "@/infrastructure/lib/query/keys"

export const useCreateWorkoutSetType = () =>
  useMutation({
    mutationFn: (input: CreateWorkoutSetTypeInput) =>
      new CreateWorkoutSetTypeService().execute(input),
    onSuccess: workoutSetType =>
      queryClient.setQueryData<WorkoutSetType[]>(
        keys.workouts.setTypes(),
        currentSetTypes => [...(currentSetTypes ?? []), workoutSetType],
      ),
  })
