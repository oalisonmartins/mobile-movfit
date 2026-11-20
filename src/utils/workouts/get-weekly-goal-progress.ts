import { WEEKLY_SETS_RANGE } from "@/constants/training-volume"
import { EMPHASIZED_MUSCLES } from "@/enums/workout"
import type { SetTypeOption } from "@/types/set-type"
import type { WeeklyGoalProgress } from "@/types/training-volume"
import type { WorkoutDay } from "@/types/workout"
import type { WorkoutSession } from "@/types/workout-session"
import { countPlannedSetsByMuscle } from "./count-planned-sets-by-muscle"
import { countValidSetsByMuscle } from "./sessions/count-valid-sets-by-muscle"
import { filterSessionsInWeek } from "./sessions/filter-sessions-in-week"
import { sumSetsByMuscle } from "./sum-sets-by-muscle"

interface GetWeeklyGoalProgressInput {
  sessions: WorkoutSession[]
  workoutDays: WorkoutDay[]
  setTypeOptions: SetTypeOption[]
  now?: Date
}

export const getWeeklyGoalProgress = ({
  sessions,
  workoutDays,
  setTypeOptions,
  now,
}: GetWeeklyGoalProgressInput): WeeklyGoalProgress => {
  const planned = countPlannedSetsByMuscle(
    workoutDays
      .filter(workoutDay => !workoutDay.isRest)
      .flatMap(workoutDay => workoutDay.exercises),
  )
  const done = sumSetsByMuscle(
    filterSessionsInWeek(sessions, now).map(session =>
      countValidSetsByMuscle({ session, workoutDays, setTypeOptions }),
    ),
  )

  const muscles = EMPHASIZED_MUSCLES.filter(
    muscle => (planned[muscle] ?? 0) > 0 || (done[muscle] ?? 0) > 0,
  ).map(muscle => {
    const doneSets = done[muscle] ?? 0

    return {
      muscle,
      doneSets,
      plannedSets: planned[muscle] ?? 0,
      isGoalMet: doneSets >= WEEKLY_SETS_RANGE.min,
    }
  })

  return {
    muscles,
    doneSets: muscles.reduce((total, row) => total + row.doneSets, 0),
    plannedSets: muscles.reduce((total, row) => total + row.plannedSets, 0),
  }
}
