import { minutesToSeconds } from "date-fns"
import type { WorkoutSetType } from "@/types/set-type"
import type { DayDraft } from "@/types/workout-draft"
import type { WorkoutPlanInput } from "@/types/workout-plan-input"
import { parseDecimal } from "@/utils/numbers/parse-decimal"
import { parseInteger } from "@/utils/numbers/parse-integer"
import { toApiSetTypeId } from "./set-types/to-api-set-type-id"

interface BuildWorkoutPlanInputParams {
  name: string
  days: DayDraft[]
  workoutSetTypes: WorkoutSetType[]
}

export const buildWorkoutPlanInput = ({
  name,
  days,
  workoutSetTypes,
}: BuildWorkoutPlanInputParams): WorkoutPlanInput => {
  return {
    name: name.trim(),
    workoutDays: days.map(day => ({
      weekDay: day.weekDay,
      isRest: day.isRest,
      name: day.isRest ? "Descanso" : day.name.trim(),
      estimatedDurationInSeconds: day.isRest ? 0 : minutesToSeconds(parseInteger(day.minutes)),
      exercises: day.isRest
        ? []
        : day.exercises.map((exercise, order) => ({
            name: exercise.name.trim(),
            order,
            isBodyweight: exercise.isBodyweight,
            ...(exercise.primaryMuscle ? { primaryMuscle: exercise.primaryMuscle } : {}),
            sets: exercise.setTypeIds.map(setTypeId => ({ typeId: toApiSetTypeId(setTypeId, workoutSetTypes) })),
            minReps: parseInteger(exercise.minReps),
            maxReps: parseInteger(exercise.maxReps),
            targetRepsInReserve: parseInteger(exercise.repsInReserve),
            restTimeInSeconds: parseInteger(exercise.rest),
            weightIncrementInKg: parseDecimal(exercise.weightIncrement),
          })),
    })),
  }
}
