import type { EmphasizedMuscle } from "@/enums/workout"
import type { WeekSplit } from "@/types/training-volume"

const CORE_MUSCLES: EmphasizedMuscle[] = [
  "CHEST",
  "BACK",
  "SHOULDERS",
  "BICEPS",
  "TRICEPS",
  "QUADRICEPS",
  "HAMSTRINGS",
  "GLUTES",
  "CALVES",
  "CORE",
]

const OPTIONAL_MUSCLES: EmphasizedMuscle[] = ["FOREARMS", "LOWER_BACK"]

export interface WeeklyMuscleSource {
  letter: string
  sets: number
}

export interface WeeklyMuscleSets {
  muscle: EmphasizedMuscle
  sets: number
  sources: WeeklyMuscleSource[]
}

export const getWeeklySetsByMuscle = (
  weekSplit: WeekSplit,
): WeeklyMuscleSets[] => {
  const optionalMuscles = OPTIONAL_MUSCLES.filter(
    muscle => (weekSplit.weeklySetsByMuscle[muscle] ?? 0) > 0,
  )

  return [...CORE_MUSCLES, ...optionalMuscles].map(muscle => ({
    muscle,
    sets: weekSplit.weeklySetsByMuscle[muscle] ?? 0,
    sources: weekSplit.days.flatMap(day => {
      const sets = day.setsByMuscle[muscle] ?? 0

      return day.letter && sets > 0 ? [{ letter: day.letter, sets }] : []
    }),
  }))
}
