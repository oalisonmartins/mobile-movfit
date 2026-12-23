import { formatApiDate } from "@/application/helpers/dates/format-api-date"
import { formatDecimal } from "@/application/helpers/numbers/format-decimal"
import { DraftOnboardingSchema } from "@/presentation/types/schemas/onboarding"
import { INPUT_DATE_FORMAT } from "@/shared/constants/date-formats"
import { WEEK_DAYS } from "@/shared/enums/week-day"
import { ToPreferenceDraftInput } from "./types"

export function toDraftPreference({
  profile,
  dietPreference,
  workoutPreference,
}: ToPreferenceDraftInput): DraftOnboardingSchema {
  const targetWeight =
    profile.targetWeight === null ? "" : formatDecimal(profile.targetWeight)

  const availableWeekDays =
    workoutPreference?.availableWeekDays ??
    WEEK_DAYS.slice(0, workoutPreference?.availableDaysPerWeek ?? 3)

  return {
    profile: {
      goal: profile.goal,
      biologicalSex: profile.biologicalSex,
      birthDate: formatApiDate(profile.birthDate, INPUT_DATE_FORMAT),
      unitSystem: profile.unitSystem,
      height: String(profile.height),
      currentWeight: formatDecimal(profile.currentWeight),
      targetWeight,
      activityLevel: profile.activityLevel,
      timezone: profile.timezone,
      locale: profile.locale,
    },
    dietPreference: {
      dietType: dietPreference.dietType,
      mealsPerDay: dietPreference.mealsPerDay,
      restrictions: dietPreference.restrictions,
      allergies: dietPreference.allergies,
    },
    workoutPreference: {
      experienceLevel: workoutPreference?.experienceLevel ?? "INTERMEDIATE",
      sessionsDuration: workoutPreference?.sessionsDuration ?? "MEDIUM",
      availableWeekDays,
      emphasizedMuscles: workoutPreference?.emphasizedMuscles ?? [],
    },
    bodyMeasurements: {},
  }
}
