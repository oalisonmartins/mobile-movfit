import { filterSessionsInWeek } from "@/application/helpers/workouts/sessions/filter-sessions-in-week"
import { WEEKLY_SETS_RANGE } from "@/domain/constants/workout-volume"
import { countPlannedSetsByMuscle } from "@/domain/helpers/workouts/count-planned-sets-by-muscle"
import { countValidSetsByMuscle } from "@/domain/helpers/workouts/sessions/count-valid-sets-by-muscle"
import { sumSetsByMuscle } from "@/domain/helpers/workouts/sum-sets-by-muscle"
import { EMPHASIZED_MUSCLES } from "@/shared/enums/workout"
import type { WeeklyGoalProgress } from "@/shared/types/workout-volume"
import { GetWeeklyGoalProgressInput } from "./types"

export function getWeeklyGoalProgress({
  sessions,
  workoutDays,
  setTypeOptions,
  now,
}: GetWeeklyGoalProgressInput): WeeklyGoalProgress {
  const plannedSetsByMuscle = countPlannedSetsByMuscle(
    workoutDays
      .filter(workoutDay => {
        return !workoutDay.isRest
      })
      .flatMap(workoutDay => {
        return workoutDay.exercises
      }),
  )
  const doneSetsByMuscle = sumSetsByMuscle(
    filterSessionsInWeek(sessions, now).map(session => {
      return countValidSetsByMuscle({ session, workoutDays, setTypeOptions })
    }),
  )

  const muscles = EMPHASIZED_MUSCLES.filter(muscle => {
    return (
      (plannedSetsByMuscle[muscle] ?? 0) > 0 ||
      (doneSetsByMuscle[muscle] ?? 0) > 0
    )
  }).map(muscle => {
    const doneSets = doneSetsByMuscle[muscle] ?? 0

    return {
      muscle,
      doneSets,
      plannedSets: plannedSetsByMuscle[muscle] ?? 0,
      isGoalMet: doneSets >= WEEKLY_SETS_RANGE.min,
    }
  })

  const doneSets = muscles.reduce((total, row) => {
    return total + row.doneSets
  }, 0)
  const plannedSets = muscles.reduce((total, row) => {
    return total + row.plannedSets
  }, 0)

  return {
    muscles,
    doneSets,
    plannedSets,
  }
}
