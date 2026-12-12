import { FIRST_LETTER_CODE } from "@/constants/workout/plan/week-split"
import { EMPHASIZED_MUSCLES, WEEK_DAYS } from "@/domain/enums/workout"
import type { WorkoutDay } from "@/domain/types/workout"
import type { WeekSplit, WeekSplitDay } from "@/domain/types/workout-volume"
import { countPlannedSetsByMuscle } from "./count-planned-sets-by-muscle"
import { getFocusMuscles } from "./get-focus-muscles"
import { sumSetsByMuscle } from "./sum-sets-by-muscle"

export const buildWeekSplit = (workoutDays: WorkoutDay[]): WeekSplit => {
  let workoutDaysCount = 0

  const days = WEEK_DAYS.map<WeekSplitDay>(weekDay => {
    const workoutDay = workoutDays.find(
      planDay => planDay.weekDay === weekDay && !planDay.isRest,
    )

    if (!workoutDay) {
      return {
        weekDay,
        workoutDay: null,
        letter: null,
        focus: [],
        setsByMuscle: {},
        totalSets: 0,
      }
    }

    const letter = String.fromCharCode(FIRST_LETTER_CODE + workoutDaysCount)
    const setsByMuscle = countPlannedSetsByMuscle(workoutDay.exercises)
    const totalSets = workoutDay.exercises.reduce((total, exercise) => {
      return total + exercise.targetSets
    }, 0)

    workoutDaysCount++

    return {
      weekDay,
      workoutDay,
      letter,
      focus: getFocusMuscles(setsByMuscle),
      setsByMuscle,
      totalSets,
    }
  })

  const weeklySetsByMuscle = sumSetsByMuscle(days.map(day => day.setsByMuscle))
  const muscles = EMPHASIZED_MUSCLES.filter(
    muscle => (weeklySetsByMuscle[muscle] ?? 0) > 0,
  )

  return {
    days,
    muscles,
    weeklySetsByMuscle,
  }
}
