import { INPUT_DATE_FORMAT } from "@/constants/dates"
import { WEEK_DAYS } from "@/enums/workout"
import type { OnboardingSchemaDraft } from "@/schemas/onboarding"
import type { DietPreference } from "@/types/diet"
import type { Profile } from "@/types/profile"
import type { WorkoutPreference } from "@/types/workout"
import { formatApiDate } from "@/utils/dates/format-api-date"
import { formatDecimal } from "@/utils/numbers/format-decimal"

interface ToPreferenceDraftInput {
  profile: Profile
  dietPreference: DietPreference
  workoutPreference?: WorkoutPreference
}

export const toPreferenceDraft = ({
  profile,
  dietPreference,
  workoutPreference,
}: ToPreferenceDraftInput): OnboardingSchemaDraft => ({
  profile: {
    goal: profile.goal,
    biologicalSex: profile.biologicalSex,
    birthDate: formatApiDate(profile.birthDate, INPUT_DATE_FORMAT),
    unitSystem: profile.unitSystem,
    height: String(profile.height),
    currentWeight: formatDecimal(profile.currentWeight),
    targetWeight:
      profile.targetWeight === null ? "" : formatDecimal(profile.targetWeight),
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
    availableWeekDays:
      workoutPreference?.availableWeekDays ??
      WEEK_DAYS.slice(0, workoutPreference?.availableDaysPerWeek ?? 3),
    emphasizedMuscles: workoutPreference?.emphasizedMuscles ?? [],
  },
  bodyMeasurements: {},
})
