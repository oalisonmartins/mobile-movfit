import {
  CORE_MUSCLES,
  OPTIONAL_MUSCLES,
} from "@/domain/constants/workout/volume/weekly-muscles"
import type { WeekSplit } from "@/shared/types/workout-volume"
import { WeeklyMuscleSets } from "./types"

export function getWeeklySetsByMuscle(
  weekSplit: WeekSplit,
): WeeklyMuscleSets[] {
  const optionalMuscles = OPTIONAL_MUSCLES.filter(muscle => {
    return (weekSplit.weeklySetsByMuscle[muscle] ?? 0) > 0
  })

  return [...CORE_MUSCLES, ...optionalMuscles].map(muscle => {
    return {
      muscle,
      sets: weekSplit.weeklySetsByMuscle[muscle] ?? 0,
      sources: weekSplit.days.flatMap(day => {
        const sets = day.setsByMuscle[muscle] ?? 0

        if (day.letter && sets > 0) {
          return [{ letter: day.letter, sets }]
        }

        return []
      }),
    }
  })
}
