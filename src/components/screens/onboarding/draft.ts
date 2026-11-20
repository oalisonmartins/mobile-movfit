import { z } from "zod"
import { SESSIONS_DURATION_SECONDS } from "@/constants/labels"
import { DEFAULT_UNIT_SYSTEM } from "@/constants/units"
import { EMPHASIZED_MUSCLES } from "@/enums/workout"
import {
  BodyMeasurementsDraft,
  createProfileSchema,
  DietPreferenceDraft,
  dietPreferenceSchema,
  ProfileDraft,
  WorkoutPreferenceDraft,
  workoutPreferenceSchema,
} from "@/schemas/onboarding"
import { type CompleteOnboardingInput } from "@/types/onboarding"
import { getDeviceTimezone } from "@/utils/dates/get-device-timezone"
import { parseInputDate } from "@/utils/dates/parse-input-date"
import { parseDecimal } from "@/utils/numbers/parse-decimal"

export interface Draft {
  profile: ProfileDraft
  dietPreference: DietPreferenceDraft
  workoutPreference: WorkoutPreferenceDraft
  bodyMeasurements: BodyMeasurementsDraft
}

export const initialDraft = (): Draft => ({
  profile: {
    goal: "MAINTENANCE",
    biologicalSex: "MALE",
    birthDate: "",
    unitSystem: DEFAULT_UNIT_SYSTEM,
    height: "",
    currentWeight: "",
    targetWeight: "",
    activityLevel: "MODERATELY_ACTIVE",
    timezone: getDeviceTimezone(),
    locale: "pt-BR",
  },
  dietPreference: {
    dietType: "STANDARD",
    mealsPerDay: 4,
    restrictions: [],
    allergies: [],
  },
  workoutPreference: {
    experienceLevel: "INTERMEDIATE",
    sessionsDuration: "MEDIUM",
    availableDaysPerWeek: 3,
    emphasizedMuscles: [],
  },
  bodyMeasurements: {},
})

export type Errors = Record<string, string>

export const validate = <S extends z.ZodType>(schema: S, value: unknown): Errors => {
  const result = schema.safeParse(value)

  if (result.success) {
    return {}
  }

  const errors: Errors = {}

  for (const issue of result.error.issues) {
    const key = String(issue.path[0] ?? "_")
    errors[key] ??= issue.message
  }

  return errors
}

export const toPayload = (draft: Draft): CompleteOnboardingInput => {
  const unitSystem = draft.profile.unitSystem ?? DEFAULT_UNIT_SYSTEM
  const profile = createProfileSchema(unitSystem).parse(draft.profile)
  const dietPreference = dietPreferenceSchema.parse(draft.dietPreference)
  const workoutPreference = workoutPreferenceSchema.parse(draft.workoutPreference)

  const measurements = EMPHASIZED_MUSCLES.filter(muscle => draft.bodyMeasurements[muscle]?.trim()).map(muscle => ({
    site: muscle,
    value: parseDecimal(draft.bodyMeasurements[muscle] ?? ""),
  }))

  return {
    profile: {
      goal: profile.goal,
      biologicalSex: profile.biologicalSex,
      birthDate: parseInputDate(draft.profile.birthDate ?? "") ?? "",
      height: profile.height,
      currentWeight: profile.currentWeight,
      ...(profile.targetWeight.trim() ? { targetWeight: parseDecimal(profile.targetWeight) } : {}),
      activityLevel: profile.activityLevel,
      timezone: profile.timezone,
      locale: profile.locale,
      language: profile.locale.startsWith("pt") ? "pt" : "en",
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
      availableTimePerDayInSeconds: SESSIONS_DURATION_SECONDS[workoutPreference.sessionsDuration],
    },
    bodyMeasurement: {
      measurements,
    },
  }
}
