import type { UpdateWorkoutPlanInput } from "@/shared/types/workout-plan-input"
import { BuildUpdateWorkoutPlanInput } from "./types"

export function buildUpdateWorkoutPlanInput({
  planWorkoutDays,
  input,
  days,
}: BuildUpdateWorkoutPlanInput): UpdateWorkoutPlanInput {
  return {
    name: input.name,
    mode: input.mode,
    workoutDays: input.workoutDays.flatMap((workoutDayInput, dayIndex) => {
      const day = days[dayIndex]
      const workoutDay = planWorkoutDays.find(currentDay => {
        return currentDay.id === day?.id
      })

      if (!day?.id) {
        return []
      }

      // biome-ignore format: ternário legível
      const coverImageUrl = workoutDay?.coverImageUrl
        ? workoutDay.coverImageUrl
        : undefined

      return {
        ...workoutDayInput,
        id: day.id,
        coverImageUrl,
        exercises: workoutDayInput.exercises.map(
          (exerciseInput, exerciseIndex) => {
            const exerciseId = day.exercises[exerciseIndex]?.id

            if (exerciseId) {
              return {
                ...exerciseInput,
                id: exerciseId,
              }
            }

            return exerciseInput
          },
        ),
      }
    }),
  }
}
