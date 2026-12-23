import { DEFAULT_UNIT_SYSTEM } from "@/application/adapters/units"
import { EMPHASIZED_MUSCLES } from "@/application/adapters/workout"
import { parseInputDate } from "@/application/helpers/dates/parse-input-date"
import { SESSIONS_DURATION_SECONDS } from "@/presentation/constants/labels"
import {
  dietPreferenceSchema,
  profileSchema,
  workoutPreferenceSchema,
} from "@/presentation/schemas/onboarding"
import { DraftOnboardingSchema } from "@/presentation/types/schemas/onboarding"
import { CompleteOnboardingInput } from "@/shared/contracts/inputs/onboarding"
import { parseDecimal } from "@/shared/helpers/parse-decimal"
import { languageFromLocale } from "@/shared/helpers/user/language-from-locale"

export function toCompleteOnboardingInput(
  draft: DraftOnboardingSchema,
): CompleteOnboardingInput {
  const unitSystem = draft.profile.unitSystem ?? DEFAULT_UNIT_SYSTEM
  const profile = profileSchema(unitSystem).parse(draft.profile)
  const dietPreference = dietPreferenceSchema.parse(draft.dietPreference)
  const workoutPreference = workoutPreferenceSchema.parse(
    draft.workoutPreference,
  )

  const measurements = EMPHASIZED_MUSCLES.filter(muscle => {
    return draft.bodyMeasurements[muscle]?.trim()
  }).map(muscle => {
    return {
      site: muscle,
      value: parseDecimal(draft.bodyMeasurements[muscle] ?? ""),
    }
  })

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
