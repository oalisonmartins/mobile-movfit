import { minutesToSeconds } from "date-fns"
import { parseInteger } from "@/shared/helpers/numbers/parse-integer"
import { parseDecimal } from "@/shared/helpers/parse-decimal"
import type { WorkoutPlanInput } from "@/shared/types/workout-plan-input"
import { buildPlannedSets } from "./build-planned-sets"
import { BuildWorkoutPlanInput } from "./types"

export function buildWorkoutPlanInput({
  name,
  mode,
  days,
  workoutSetTypes,
}: BuildWorkoutPlanInput): WorkoutPlanInput {
  return {
    name: name.trim(),
    mode,
    workoutDays: days.map(day => {
      if (day.isRest) {
        return {
          weekDay: day.weekDay,
          isRest: day.isRest,
          name: "Descanso",
          estimatedDurationInSeconds: 0,
          exercises: [],
        }
      }

      return {
        weekDay: day.weekDay,
        isRest: day.isRest,
        name: day.name.trim(),
        estimatedDurationInSeconds: minutesToSeconds(parseInteger(day.minutes)),
        exercises: day.exercises.map((exercise, order) => {
          return {
            name: exercise.name.trim(),
            order,
            isBodyweight: exercise.isBodyweight,
            primaryMuscle: exercise.primaryMuscle ?? undefined,
            ...buildPlannedSets(exercise, mode, workoutSetTypes),
            minReps: parseInteger(exercise.minReps),
            maxReps: parseInteger(exercise.maxReps),
            targetRepsInReserve: parseInteger(exercise.repsInReserve),
            restTimeInSeconds: parseInteger(exercise.rest),
            weightIncrement: parseDecimal(exercise.weightIncrement),
          }
        }),
      }
    }),
  }
}
