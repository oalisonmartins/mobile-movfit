import { WEEK_DAYS, type WorkoutDay, type WorkoutPlan } from "@/api/types"
import { secondsToDuration, weekDayIndex } from "./format"
import { pluralExercises } from "./labels"

export const todayWeekDay = () => WEEK_DAYS[weekDayIndex()] ?? "MONDAY"

export const findWorkoutDay = (plan: WorkoutPlan | null | undefined, weekDay = todayWeekDay()) =>
  plan?.workoutDays.find(d => d.weekDay === weekDay)

export const describeWorkoutDay = (day: WorkoutDay | undefined) => {
  if (!day || day.isRest) return "Recuperação"
  return `${pluralExercises(day.exercises.length)} · ${secondsToDuration(day.estimatedDurationInSeconds)}`
}

export const totalSets = (day: WorkoutDay | undefined) => day?.exercises.reduce((s, e) => s + e.sets, 0) ?? 0
