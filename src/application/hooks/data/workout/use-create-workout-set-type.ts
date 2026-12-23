import { useMutation } from "@tanstack/react-query"
import { setTypeController } from "@/application/controllers/set-type-controller"
import { queryClient } from "@/application/lib/query/client"
import { keys } from "@/application/lib/query/keys"
import type { CreateWorkoutSetTypeInput } from "@/shared/contracts/inputs/set-type"
import type { WorkoutSetType } from "@/shared/contracts/workout"

export function useCreateWorkoutSetType() {
  return useMutation({
    mutationFn: (input: CreateWorkoutSetTypeInput) => {
      return setTypeController.createWorkoutSetType(input)
    },
    onSuccess: workoutSetType => {
      return queryClient.setQueryData<WorkoutSetType[]>(
        keys.workouts.setTypes(),
        currentSetTypes => {
          return [...(currentSetTypes ?? []), workoutSetType]
        },
      )
    },
  })
}
