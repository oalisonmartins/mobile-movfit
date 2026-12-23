import { FIRST_LETTER_CODE } from "@/domain/constants/workout/plan/week-split"
import { countPlannedSetsByMuscle } from "@/domain/helpers/workouts/count-planned-sets-by-muscle"
import { getFocusMuscles } from "@/domain/helpers/workouts/get-focus-muscles"
import { sumSetsByMuscle } from "@/domain/helpers/workouts/sum-sets-by-muscle"
import { WEEK_DAYS } from "@/shared/enums/week-day"
import { EMPHASIZED_MUSCLES } from "@/shared/enums/workout"
import type { WorkoutDay } from "@/shared/types/workout"
import type { WeekSplit, WeekSplitDay } from "@/shared/types/workout-volume"

export function buildWeekSplit(workoutDays: WorkoutDay[]): WeekSplit {
  let workoutDaysCount = 0

  const days = WEEK_DAYS.map<WeekSplitDay>(weekDay => {
    const workoutDay = workoutDays.find(planDay => {
      return planDay.weekDay === weekDay && !planDay.isRest
    })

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

  const weeklySetsByMuscle = sumSetsByMuscle(
    days.map(day => {
      return day.setsByMuscle
    }),
  )
  const muscles = EMPHASIZED_MUSCLES.filter(muscle => {
    return (weeklySetsByMuscle[muscle] ?? 0) > 0
  })

  return {
    days,
    muscles,
    weeklySetsByMuscle,
  }
}
