import { secondsToMinutes } from "date-fns"
import { DEFAULT_PROGRESSION_RULE } from "@/constants/progression"
import { DEFAULT_WEIGHT_INCREMENT } from "@/constants/units"
import type { UnitSystem } from "@/enums/profile"
import { WEEK_DAYS } from "@/enums/workout"
import type { WorkoutSetType } from "@/types/set-type"
import type { WorkoutDay } from "@/types/workout"
import type { DayDraft } from "@/types/workout-draft"
import { createLocalId } from "@/utils/create-local-id"
import { formatDecimal } from "@/utils/numbers/format-decimal"
import { getPlannedSetTypeIds } from "./get-planned-set-type-ids"

export const createDayDraftsFromPlan = (
  planWorkoutDays: WorkoutDay[],
  workoutSetTypes: WorkoutSetType[],
  unitSystem: UnitSystem,
): DayDraft[] => {
  return WEEK_DAYS.map(weekDay => {
    const workoutDay = planWorkoutDays.find(day => day.weekDay === weekDay)

    if (!workoutDay || workoutDay.isRest) {
      return {
        id: workoutDay?.id,
        weekDay,
        isRest: true,
        name: "",
        minutes: "0",
        exercises: [],
      }
    }

    return {
      id: workoutDay.id,
      weekDay,
      isRest: false,
      name: workoutDay.name,
      minutes: String(secondsToMinutes(workoutDay.estimatedDurationInSeconds)),
      exercises: workoutDay.exercises
        .slice()
        .sort((first, second) => first.order - second.order)
        .map(exercise => ({
          key: createLocalId("exercise"),
          id: exercise.id,
          name: exercise.name,
          primaryMuscle: exercise.primaryMuscle,
          isBodyweight: exercise.isBodyweight,
          setTypeIds: getPlannedSetTypeIds(exercise, workoutSetTypes),
          rest: String(exercise.restTimeInSeconds),
          minReps: String(exercise.minReps),
          maxReps: String(exercise.maxReps),
          repsInReserve: String(
            exercise.targetRepsInReserve ??
              DEFAULT_PROGRESSION_RULE.targetRepsInReserve,
          ),
          weightIncrement: formatDecimal(
            exercise.weightIncrement || DEFAULT_WEIGHT_INCREMENT[unitSystem],
          ),
        })),
    }
  })
}
