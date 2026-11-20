import type { WorkoutDay } from "@/types/workout"
import type { DayDraft } from "@/types/workout-draft"
import type {
  UpdateWorkoutPlanInput,
  WorkoutPlanInput,
} from "@/types/workout-plan-input"

interface BuildUpdateWorkoutPlanInputParams {
  planWorkoutDays: WorkoutDay[]
  input: WorkoutPlanInput
  days: DayDraft[]
}

export const buildUpdateWorkoutPlanInput = ({
  planWorkoutDays,
  input,
  days,
}: BuildUpdateWorkoutPlanInputParams): UpdateWorkoutPlanInput => ({
  name: input.name,
  mode: input.mode,
  workoutDays: input.workoutDays.flatMap((workoutDayInput, dayIndex) => {
    const day = days[dayIndex]
    const workoutDay = planWorkoutDays.find(
      currentDay => currentDay.id === day?.id,
    )

    if (!day?.id) return []

    return {
      ...workoutDayInput,
      id: day.id,
      ...(workoutDay?.coverImageUrl
        ? { coverImageUrl: workoutDay.coverImageUrl }
        : {}),
      exercises: workoutDayInput.exercises.map(
        (exerciseInput, exerciseIndex) => {
          const exerciseId = day.exercises[exerciseIndex]?.id

          return exerciseId
            ? { ...exerciseInput, id: exerciseId }
            : exerciseInput
        },
      ),
    }
  }),
})
