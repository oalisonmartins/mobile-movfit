import { secondsToMinutes } from "date-fns"
import { DEFAULT_WEIGHT_INCREMENT } from "@/constants/units"
import {
  DEFAULT_REPS_RANGE_BY_EXPERIENCE,
  MAX_SUGGESTED_SESSION_MINUTES,
  WORKOUT_TEMPLATES,
} from "@/constants/workout-templates"
import type { UnitSystem } from "@/enums/profile"
import { WEEK_DAYS } from "@/enums/workout"
import { WorkoutPreference } from "@/types/workout"
import { DayDraft } from "@/types/workout-draft"
import { createLocalId } from "@/utils/create-local-id"
import { formatDecimal } from "@/utils/numbers/format-decimal"
import { pickTrainingDays } from "./pick-training-days"

export const suggestWorkoutPlan = (
  preference: WorkoutPreference,
  unitSystem: UnitSystem,
): DayDraft[] => {
  const trainingDays = pickTrainingDays(preference.availableDaysPerWeek)
  const availableMinutes = secondsToMinutes(
    preference.availableTimePerDayInSeconds,
  )
  const minutes = String(
    Math.min(MAX_SUGGESTED_SESSION_MINUTES, availableMinutes),
  )
  const repsRange = DEFAULT_REPS_RANGE_BY_EXPERIENCE[preference.experienceLevel]

  let templateIndex = 0

  return WEEK_DAYS.map(weekDay => {
    if (!trainingDays.includes(weekDay)) {
      return { weekDay, isRest: true, name: "", minutes: "0", exercises: [] }
    }

    const template =
      WORKOUT_TEMPLATES[templateIndex++ % WORKOUT_TEMPLATES.length]

    return {
      weekDay,
      isRest: false,
      name: template.name,
      minutes,
      exercises: template.exercises.map(exercise => ({
        ...exercise,
        key: createLocalId("exercise"),
        minReps: String(repsRange.minReps),
        maxReps: String(repsRange.maxReps),
        weightIncrement: formatDecimal(DEFAULT_WEIGHT_INCREMENT[unitSystem]),
      })),
    }
  })
}
