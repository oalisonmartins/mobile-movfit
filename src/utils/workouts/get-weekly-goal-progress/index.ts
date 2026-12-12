import { WEEKLY_SETS_RANGE } from "@/constants/workout-volume"
import { EMPHASIZED_MUSCLES } from "@/domain/enums/workout"
import type { WeeklyGoalProgress } from "@/domain/types/workout-volume"
import { countPlannedSetsByMuscle } from "../count-planned-sets-by-muscle"
import { countValidSetsByMuscle } from "../sessions/count-valid-sets-by-muscle"
import { filterSessionsInWeek } from "../sessions/filter-sessions-in-week"
import { sumSetsByMuscle } from "../sum-sets-by-muscle"
import { GetWeeklyGoalProgressInput } from "./types"

export const getWeeklyGoalProgress = ({
  sessions,
  workoutDays,
  setTypeOptions,
  now,
}: GetWeeklyGoalProgressInput): WeeklyGoalProgress => {
  const plannedSetsByMuscle = countPlannedSetsByMuscle(
    workoutDays
      .filter(workoutDay => !workoutDay.isRest)
      .flatMap(workoutDay => workoutDay.exercises),
  )
  const doneSetsByMuscle = sumSetsByMuscle(
    filterSessionsInWeek(sessions, now).map(session =>
      countValidSetsByMuscle({ session, workoutDays, setTypeOptions }),
    ),
  )

  const muscles = EMPHASIZED_MUSCLES.filter(
    muscle =>
      (plannedSetsByMuscle[muscle] ?? 0) > 0 ||
      (doneSetsByMuscle[muscle] ?? 0) > 0,
  ).map(muscle => {
    const doneSets = doneSetsByMuscle[muscle] ?? 0

    return {
      muscle,
      doneSets,
      plannedSets: plannedSetsByMuscle[muscle] ?? 0,
      isGoalMet: doneSets >= WEEKLY_SETS_RANGE.min,
    }
  })

  const doneSets = muscles.reduce((total, row) => total + row.doneSets, 0)
  const plannedSets = muscles.reduce((total, row) => total + row.plannedSets, 0)

  return {
    muscles,
    doneSets,
    plannedSets,
  }
}
