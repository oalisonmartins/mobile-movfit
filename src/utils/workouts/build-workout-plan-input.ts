import { minutesToSeconds } from "date-fns"
import type { WorkoutPlanMode } from "@/enums/workout"
import type { WorkoutSetType } from "@/types/set-type"
import type { DayDraft, ExerciseDraft } from "@/types/workout-draft"
import type { WorkoutPlanInput } from "@/types/workout-plan-input"
import { parseDecimal } from "@/utils/numbers/parse-decimal"
import { parseInteger } from "@/utils/numbers/parse-integer"
import { toApiSetTypeId } from "./set-types/to-api-set-type-id"

interface BuildWorkoutPlanInputParams {
  name: string
  mode: WorkoutPlanMode
  days: DayDraft[]
  workoutSetTypes: WorkoutSetType[]
}

const buildPlannedSets = (
  exercise: ExerciseDraft,
  mode: WorkoutPlanMode,
  workoutSetTypes: WorkoutSetType[],
) => {
  if (mode === "BASIC") {
    return { targetSets: exercise.setTypeIds.length }
  }

  return {
    sets: exercise.setTypeIds.map(setTypeId => ({
      typeId: toApiSetTypeId(setTypeId, workoutSetTypes),
    })),
  }
}

export const buildWorkoutPlanInput = ({
  name,
  mode,
  days,
  workoutSetTypes,
}: BuildWorkoutPlanInputParams): WorkoutPlanInput => {
  return {
    name: name.trim(),
    mode,
    workoutDays: days.map(day => ({
      weekDay: day.weekDay,
      isRest: day.isRest,
      name: day.isRest ? "Descanso" : day.name.trim(),
      estimatedDurationInSeconds: day.isRest
        ? 0
        : minutesToSeconds(parseInteger(day.minutes)),
      exercises: day.isRest
        ? []
        : day.exercises.map((exercise, order) => ({
            name: exercise.name.trim(),
            order,
            isBodyweight: exercise.isBodyweight,
            ...(exercise.primaryMuscle
              ? { primaryMuscle: exercise.primaryMuscle }
              : {}),
            ...buildPlannedSets(exercise, mode, workoutSetTypes),
            minReps: parseInteger(exercise.minReps),
            maxReps: parseInteger(exercise.maxReps),
            targetRepsInReserve: parseInteger(exercise.repsInReserve),
            restTimeInSeconds: parseInteger(exercise.rest),
            weightIncrement: parseDecimal(exercise.weightIncrement),
          })),
    })),
  }
}
