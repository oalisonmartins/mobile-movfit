import { z } from "zod"
import { SESSIONS_DURATION_SECONDS } from "@/constants/labels"
import { DIET_GOALS, DIET_TYPES } from "@/enums/diet"
import { ACTIVITY_LEVELS, BIOLOGICAL_SEXES } from "@/enums/profile"
import {
  EMPHASIZED_MUSCLES,
  type EmphasizedMuscle,
  EXPERIENCE_LEVELS,
  SESSIONS_DURATIONS,
  WORKOUT_GOALS,
} from "@/enums/workout"
import { birthDateText, heightText, measureText, weightText } from "@/schemas/profile"
import { type CompleteOnboardingInput } from "@/types/onboarding"
import { getDeviceTimezone } from "@/utils/dates/get-device-timezone"
import { parseInputDate } from "@/utils/dates/parse-input-date"
import { toApiDate } from "@/utils/dates/to-api-date"
import { parseDecimal } from "@/utils/numbers/parse-decimal"

export const profileSchema = z.object({
  biologicalSex: z.enum(BIOLOGICAL_SEXES, "Selecione o sexo biológico"),
  birthDate: birthDateText,
  heightInCm: heightText,
  currentWeightInKg: weightText,
  targetWeightInKg: z.string().refine(v => !v.trim() || weightText.safeParse(v).success, "Peso entre 20 e 400 kg"),
  activityLevel: z.enum(ACTIVITY_LEVELS, "Selecione o nível de atividade"),
  timezone: z.string().min(1, "Selecione o fuso horário"),
  locale: z.string().min(2),
})

export const dietSchema = z.object({
  goal: z.enum(DIET_GOALS, "Selecione um objetivo"),
  dietType: z.enum(DIET_TYPES, "Selecione o tipo de dieta"),
  mealsPerDay: z.number().int().min(1).max(8),
  restrictions: z.array(z.string()),
  allergies: z.array(z.string()),
})

export const workoutSchema = z.object({
  goal: z.enum(WORKOUT_GOALS, "Selecione um objetivo"),
  experienceLevel: z.enum(EXPERIENCE_LEVELS, "Selecione seu nível"),
  sessionsDuration: z.enum(SESSIONS_DURATIONS, "Selecione a duração"),
  availableDaysPerWeek: z.number().int().min(1, "Escolha ao menos 1 dia").max(7),
  emphasizedMuscles: z.array(z.enum(EMPHASIZED_MUSCLES)).max(2, "Escolha no máximo 2 grupos musculares"),
})

export const measuresSchema = z.record(
  z.string(),
  z.string().refine(v => !v.trim() || measureText.safeParse(v).success, "Medida entre 1 e 300 cm"),
)

export type ProfileDraft = { [K in keyof z.input<typeof profileSchema>]: z.input<typeof profileSchema>[K] | undefined }
export type DietDraft = Partial<z.input<typeof dietSchema>> &
  Pick<z.input<typeof dietSchema>, "mealsPerDay" | "restrictions" | "allergies">
export type WorkoutDraft = z.input<typeof workoutSchema>
export type MeasuresDraft = Partial<Record<EmphasizedMuscle, string>>

export interface Draft {
  profile: ProfileDraft
  diet: DietDraft
  workout: WorkoutDraft
  measures: MeasuresDraft
}

export const initialDraft = (): Draft => ({
  profile: {
    biologicalSex: undefined,
    birthDate: "",
    heightInCm: "",
    currentWeightInKg: "",
    targetWeightInKg: "",
    activityLevel: undefined,
    timezone: getDeviceTimezone(),
    locale: "pt-BR",
  },
  diet: { dietType: "STANDARD", mealsPerDay: 4, restrictions: [], allergies: [] },
  workout: {
    goal: "HYPERTROPHY",
    experienceLevel: "INTERMEDIATE",
    sessionsDuration: "MEDIUM",
    availableDaysPerWeek: 3,
    emphasizedMuscles: [],
  },
  measures: {},
})

export type Errors = Record<string, string>

export const validate = <S extends z.ZodType>(schema: S, value: unknown): Errors => {
  const result = schema.safeParse(value)
  if (result.success) return {}
  const errors: Errors = {}
  for (const issue of result.error.issues) {
    const key = String(issue.path[0] ?? "_")
    errors[key] ??= issue.message
  }
  return errors
}

export const toPayload = (draft: Draft): CompleteOnboardingInput => {
  const p = profileSchema.parse(draft.profile)
  const d = dietSchema.parse(draft.diet)
  const w = workoutSchema.parse(draft.workout)
  const measurements = Object.entries(draft.measures)
    .filter(([, v]) => v?.trim())
    .map(([muscle, v]) => ({ muscle: muscle as EmphasizedMuscle, valueInCm: parseDecimal(v ?? "") }))

  return {
    profile: {
      biologicalSex: p.biologicalSex,
      birthDate: parseInputDate(draft.profile.birthDate ?? "") ?? "",
      heightInCm: p.heightInCm,
      currentWeightInKg: p.currentWeightInKg,
      ...(p.targetWeightInKg.trim() ? { targetWeightInKg: parseDecimal(p.targetWeightInKg) } : {}),
      activityLevel: p.activityLevel,
      timezone: p.timezone,
      locale: p.locale,
      language: p.locale.startsWith("pt") ? "pt" : "en",
      unitSystem: "METRIC",
    },
    dietPreference: {
      goal: d.goal,
      dietType: d.dietType,
      generationType: "MANUAL",
      mealsPerDay: d.mealsPerDay,
      restrictions: d.restrictions,
      allergies: d.allergies,
    },
    workoutPreference: {
      ...w,
      availableTimePerDayInSeconds: SESSIONS_DURATION_SECONDS[w.sessionsDuration],
    },
    bodyMeasurement: { date: toApiDate(new Date(), p.timezone), measurements },
  }
}
