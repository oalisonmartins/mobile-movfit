import { MAX_GENERATED_DAYS_PER_WEEK } from "@/domain/constants/workout-generator"
import { WEEK_DAYS, type WeekDay } from "@/shared/enums/week-day"
import type { GeneratorPreference } from "./types"

export function pickWorkoutWeekDays({
  availableDaysPerWeek,
  availableWeekDays = [],
}: Pick<GeneratorPreference, "availableDaysPerWeek" | "availableWeekDays">) {
  const candidates: WeekDay[] =
    availableWeekDays.length > 0
      ? WEEK_DAYS.filter(weekDay => {
          return availableWeekDays.includes(weekDay)
        })
      : [...WEEK_DAYS]

  const count = Math.max(
    1,
    Math.min(
      availableDaysPerWeek,
      candidates.length,
      MAX_GENERATED_DAYS_PER_WEEK,
    ),
  )

  return Array.from({ length: count }, (_, index) => {
    return candidates[Math.floor((index * candidates.length) / count)]
  }).filter((weekDay): weekDay is WeekDay => {
    return weekDay !== undefined
  })
}
