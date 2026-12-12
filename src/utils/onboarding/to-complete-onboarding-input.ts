import { SESSIONS_DURATION_SECONDS } from "@/constants/labels"
import { DEFAULT_UNIT_SYSTEM } from "@/constants/units"
import { EMPHASIZED_MUSCLES } from "@/domain/enums/workout"
import { CompleteOnboardingInput } from "@/infrastructure/http/types/onboarding"
import {
  dietPreferenceSchema,
  OnboardingSchemaDraft,
  profileSchema,
  workoutPreferenceSchema,
} from "@/presentation/schemas/onboarding"
import { parseInputDate } from "@/utils/dates/parse-input-date"
import { parseDecimal } from "@/utils/numbers/parse-decimal"
import { languageFromLocale } from "@/utils/user/language-from-locale"

export const toCompleteOnboardingInput = (
  draft: OnboardingSchemaDraft,
): CompleteOnboardingInput => {
  const unitSystem = draft.profile.unitSystem ?? DEFAULT_UNIT_SYSTEM
  const profile = profileSchema(unitSystem).parse(draft.profile)
  const dietPreference = dietPreferenceSchema.parse(draft.dietPreference)
  const workoutPreference = workoutPreferenceSchema.parse(
    draft.workoutPreference,
  )

  const measurements = EMPHASIZED_MUSCLES.filter(muscle =>
    draft.bodyMeasurements[muscle]?.trim(),
  ).map(muscle => ({
    site: muscle,
    value: parseDecimal(draft.bodyMeasurements[muscle] ?? ""),
  }))

  // biome-ignore format: ternário legível
  const targetWeight = profile.targetWeight
    ? parseDecimal(profile.targetWeight)
    : undefined

  return {
    profile: {
      goal: profile.goal,
      biologicalSex: profile.biologicalSex,
      birthDate: parseInputDate(draft.profile.birthDate ?? "") ?? "",
      height: profile.height,
      currentWeight: profile.currentWeight,
      targetWeight,
      activityLevel: profile.activityLevel,
      timezone: profile.timezone,
      locale: profile.locale,
      language: languageFromLocale(profile.locale),
      unitSystem: profile.unitSystem,
    },
    dietPreference: {
      dietType: dietPreference.dietType,
      mealsPerDay: dietPreference.mealsPerDay,
      restrictions: dietPreference.restrictions,
      allergies: dietPreference.allergies,
    },
    workoutPreference: {
      ...workoutPreference,
      availableDaysPerWeek: workoutPreference.availableWeekDays.length,
      availableTimePerDayInSeconds:
        SESSIONS_DURATION_SECONDS[workoutPreference.sessionsDuration],
    },
    measurements,
  }
}
