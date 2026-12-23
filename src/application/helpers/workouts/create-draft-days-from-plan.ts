import { secondsToMinutes } from "date-fns"
import { uuid } from "expo"
import { formatDecimal } from "@/application/helpers/numbers/format-decimal"
import { DEFAULT_PROGRESSION_RULE } from "@/domain/constants/progression"
import { getPlannedSetTypeIds } from "@/domain/helpers/workouts/get-planned-set-type-ids"
import { DEFAULT_WEIGHT_INCREMENT } from "@/shared/constants/units"
import type { UnitSystem } from "@/shared/enums/profile"
import { WEEK_DAYS } from "@/shared/enums/week-day"
import type { WorkoutSetType } from "@/shared/types/set-type"
import type { WorkoutDay } from "@/shared/types/workout"
import type { DayDraft } from "@/shared/types/workout-draft"

export function createDraftDaysFromPlan(
  planWorkoutDays: WorkoutDay[],
  workoutSetTypes: WorkoutSetType[],
  unitSystem: UnitSystem,
): DayDraft[] {
  return WEEK_DAYS.map(weekDay => {
    const workoutDay = planWorkoutDays.find(day => {
      return day.weekDay === weekDay
    })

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
        .sort((a, b) => {
          return a.order - b.order
        })
        .map(exercise => {
          return {
            key: uuid.v4(),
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
          }
        }),
    }
  })
}
