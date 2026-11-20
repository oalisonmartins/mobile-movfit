import {
  DEFAULT_TRAINING_DAYS,
  MAX_TRAINING_DAYS,
  MIN_TRAINING_DAYS,
  TRAINING_DAY_PATTERNS,
} from "@/constants/workout-templates"
import { WEEK_DAYS } from "@/enums/workout"
import { clamp } from "../numbers/clamp"

export const pickTrainingDays = (daysPerWeek: number) => {
  const patternKey = clamp(daysPerWeek, MIN_TRAINING_DAYS, MAX_TRAINING_DAYS)
  const pattern =
    TRAINING_DAY_PATTERNS[patternKey] ??
    TRAINING_DAY_PATTERNS[DEFAULT_TRAINING_DAYS]

  return pattern.map(weekDayIndex => WEEK_DAYS[weekDayIndex])
}
