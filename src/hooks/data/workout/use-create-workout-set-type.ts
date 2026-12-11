import { useMutation } from "@tanstack/react-query"
import { queryClient } from "@/lib/query/client"
import { keys } from "@/lib/query/keys"
import { setTypeService } from "@/services/set-type-service"
import type { WorkoutSetType } from "@/types/set-type"

export const useCreateWorkoutSetType = () =>
  useMutation({
    mutationFn: setTypeService.create,
    onSuccess: workoutSetType =>
      queryClient.setQueryData<WorkoutSetType[]>(
        keys.workouts.setTypes(),
        currentSetTypes => [...(currentSetTypes ?? []), workoutSetType],
      ),
  })
