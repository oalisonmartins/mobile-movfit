import { EMPHASIZED_MUSCLES, WEEK_DAYS } from "@/enums/workout"
import type { WorkoutDay } from "@/types/workout"
import type { WeekSplit, WeekSplitDay } from "@/types/workout-volume"
import { countPlannedSetsByMuscle } from "./count-planned-sets-by-muscle"
import { getFocusMuscles } from "./get-focus-muscles"
import { sumSetsByMuscle } from "./sum-sets-by-muscle"

const FIRST_LETTER_CODE = "A".charCodeAt(0)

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

    workoutDaysCount++

    return {
      weekDay,
      workoutDay,
      letter,
      focus: getFocusMuscles(setsByMuscle),
      setsByMuscle,
      totalSets: workoutDay.exercises.reduce(
        (total, exercise) => total + exercise.targetSets,
        0,
      ),
    }
  })

  const weeklySetsByMuscle = sumSetsByMuscle(days.map(day => day.setsByMuscle))

  return {
    days,
    muscles: EMPHASIZED_MUSCLES.filter(
      muscle => (weeklySetsByMuscle[muscle] ?? 0) > 0,
    ),
    weeklySetsByMuscle,
  }
}
