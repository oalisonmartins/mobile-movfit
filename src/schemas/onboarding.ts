import z from "zod"
import { MEASUREMENT_RANGES } from "@/constants/body-measurement"
import { UNIT_LABELS } from "@/constants/units"
import {
  BODY_MEASUREMENT_SITES,
  BodyMeasurementSite,
} from "@/enums/body-measurement"
import { DIET_TYPES } from "@/enums/diet"
import {
  ACTIVITY_LEVELS,
  BIOLOGICAL_SEXES,
  GOALS,
  UNIT_SYSTEMS,
  type UnitSystem,
} from "@/enums/profile"
import {
  EMPHASIZED_MUSCLES,
  EXPERIENCE_LEVELS,
  SESSIONS_DURATIONS,
} from "@/enums/workout"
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
  availableDaysPerWeek: z
    .number()
    .int()
    .min(1, "Escolha ao menos 1 dia")
    .max(7),
  emphasizedMuscles: z
    .array(z.enum(EMPHASIZED_MUSCLES))
    .max(2, "Escolha no máximo 2 grupos musculares"),
})

type StepValues = Record<string, unknown>

export const stepSchema = (
  step: number,
  unitSystem: UnitSystem,
): z.ZodType<StepValues, StepValues> => {
  if (step === 0) {
    return z.object({
      profile: profileSchema(unitSystem),
    })
  }

  if (step === 1) {
    return z.object({
      dietPreference: dietPreferenceSchema,
    })
  }

  return z.object({
    workoutPreference: workoutPreferenceSchema,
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
