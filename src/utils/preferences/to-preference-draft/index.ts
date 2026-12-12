import { INPUT_DATE_FORMAT } from "@/constants/dates/formats"
import { WEEK_DAYS } from "@/domain/enums/workout"
import type { OnboardingSchemaDraft } from "@/presentation/schemas/onboarding"
import { formatApiDate } from "@/utils/dates/format-api-date"
import { formatDecimal } from "@/utils/numbers/format-decimal"
import { ToPreferenceDraftInput } from "./types"

export const toPreferenceDraft = ({
  profile,
  dietPreference,
  workoutPreference,
}: ToPreferenceDraftInput): OnboardingSchemaDraft => {
  // biome-ignore format: ternário legível
  const targetWeight = profile.targetWeight === null
    ? ""
    : formatDecimal(profile.targetWeight)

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
