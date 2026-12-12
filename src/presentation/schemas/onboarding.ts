import z from "zod"
import { MEASUREMENT_RANGES } from "@/constants/body-measurement"
import type { OnboardingQuestionStep } from "@/constants/onboarding"
import { UNIT_LABELS } from "@/constants/units"
import {
  BODY_MEASUREMENT_SITES,
  BodyMeasurementSite,
} from "@/domain/enums/body-measurement"
import { DIET_TYPES } from "@/domain/enums/diet"
import {
  ACTIVITY_LEVELS,
  BIOLOGICAL_SEXES,
  GOALS,
  UNIT_SYSTEMS,
  type UnitSystem,
} from "@/domain/enums/profile"
import {
  EMPHASIZED_MUSCLES,
  EXPERIENCE_LEVELS,
  SESSIONS_DURATIONS,
  WEEK_DAYS,
} from "@/domain/enums/workout"
import {
  birthDateText,
  heightText,
  measurementText,
  weightText,
} from "./profile"

const describeRange = (unitSystem: UnitSystem, kind: "weight" | "measure") => {
  const { min, max } = MEASUREMENT_RANGES[unitSystem][kind]
  const unit =
    kind === "weight"
      ? UNIT_LABELS[unitSystem].weight
      : UNIT_LABELS[unitSystem].length

  return `entre ${min} e ${max} ${unit}`
}

export const bodyMeasurementsSchema = (unitSystem: UnitSystem) => {
  return z
    .partialRecord(
      z.enum(BODY_MEASUREMENT_SITES),
      z
        .string()
        .refine(
          value =>
            !value.trim() ||
            measurementText(unitSystem).safeParse(value).success,
          `Medida ${describeRange(unitSystem, "measure")}`,
        ),
    )
    .optional()
}

export const profileSchema = (unitSystem: UnitSystem) => {
  return z.object({
    goal: z.enum(GOALS, "Selecione seu objetivo"),
    biologicalSex: z.enum(BIOLOGICAL_SEXES, "Selecione o sexo biológico"),
    birthDate: birthDateText,
    unitSystem: z.enum(UNIT_SYSTEMS, "Selecione o sistema de medidas"),
    height: heightText(unitSystem),
    currentWeight: weightText(unitSystem),
    targetWeight: z
      .string()
      .trim()
      .refine(
        value => !value || weightText(unitSystem).safeParse(value).success,
        `Peso ${describeRange(unitSystem, "weight")}`,
      )
      .optional(),
    activityLevel: z.enum(ACTIVITY_LEVELS, "Selecione o nível de atividade"),
    timezone: z.string().nonempty("Selecione o fuso horário"),
    locale: z.string().min(2),
  })
}

export const dietPreferenceSchema = z.object({
  dietType: z.enum(DIET_TYPES, "Selecione o tipo de dieta"),
  mealsPerDay: z.number().int().min(1).max(8),
  restrictions: z.array(z.string()),
  allergies: z.array(z.string()),
})

export const workoutPreferenceSchema = z.object({
  experienceLevel: z.enum(EXPERIENCE_LEVELS, "Selecione seu nível"),
  sessionsDuration: z.enum(SESSIONS_DURATIONS, "Selecione a duração"),
  availableWeekDays: z
    .array(z.enum(WEEK_DAYS))
    .min(1, "Escolha ao menos 1 dia"),
  emphasizedMuscles: z
    .array(z.enum(EMPHASIZED_MUSCLES))
    .max(2, "Escolha no máximo 2 grupos musculares"),
})

type StepValues = Record<string, unknown>

const STEP_PROFILE_FIELDS = {
  goal: { goal: true },
  body: {
    biologicalSex: true,
    birthDate: true,
    unitSystem: true,
    height: true,
    currentWeight: true,
    targetWeight: true,
  },
  routine: { activityLevel: true, timezone: true, locale: true },
} as const

export const stepSchema = (
  step: OnboardingQuestionStep,
  unitSystem: UnitSystem,
): z.ZodType<StepValues, StepValues> => {
  if (step === "goal" || step === "body" || step === "routine") {
    return z.object({
      profile: profileSchema(unitSystem).pick(STEP_PROFILE_FIELDS[step]),
    })
  }

  if (step === "diet") {
    return z.object({
      dietPreference: dietPreferenceSchema,
    })
  }

  if (step === "workout") {
    return z.object({
      workoutPreference: workoutPreferenceSchema.omit({
        emphasizedMuscles: true,
      }),
    })
  }

  return z.object({
    workoutPreference: workoutPreferenceSchema.pick({
      emphasizedMuscles: true,
    }),
    bodyMeasurements: bodyMeasurementsSchema(unitSystem),
  })
}

type ProfileSchema = ReturnType<typeof profileSchema>
type DietPreferenceSchema = z.input<typeof dietPreferenceSchema>
type WorkoutPreferenceSchema = z.input<typeof workoutPreferenceSchema>

export type ProfileSchemaDraft = {
  [K in keyof z.input<ProfileSchema>]: z.input<ProfileSchema>[K] | undefined
}

export type DietPreferenceSchemaDraft = Partial<DietPreferenceSchema> &
  Pick<DietPreferenceSchema, "mealsPerDay" | "restrictions" | "allergies">

export type WorkoutPreferenceSchemaDraft = WorkoutPreferenceSchema

export type BodyMeasurementsSchemaDraft = Partial<
  Record<BodyMeasurementSite, string>
>

export interface OnboardingSchemaDraft {
  profile: ProfileSchemaDraft
  dietPreference: DietPreferenceSchemaDraft
  workoutPreference: WorkoutPreferenceSchemaDraft
  bodyMeasurements: BodyMeasurementsSchemaDraft
}
