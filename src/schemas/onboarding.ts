import z from "zod"
import { UNIT_LABELS } from "@/constants/units"
import { DIET_TYPES } from "@/enums/diet"
import { ACTIVITY_LEVELS, BIOLOGICAL_SEXES, GOALS, UNIT_SYSTEMS, type UnitSystem } from "@/enums/profile"
import { EMPHASIZED_MUSCLES, EmphasizedMuscle, EXPERIENCE_LEVELS, SESSIONS_DURATIONS } from "@/enums/workout"
import { birthDateText, getHeightText, getMeasureText, getWeightText, MEASUREMENT_RANGES } from "./profile"

const describeRange = (unitSystem: UnitSystem, kind: "weight" | "measure") => {
  const { min, max } = MEASUREMENT_RANGES[unitSystem][kind]
  const unit = kind === "weight" ? UNIT_LABELS[unitSystem].weight : UNIT_LABELS[unitSystem].length

  return `entre ${min} e ${max} ${unit}`
}

export const createProfileSchema = (unitSystem: UnitSystem) => {
  const weightText = getWeightText(unitSystem)

  return z.object({
    goal: z.enum(GOALS, "Selecione seu objetivo"),
    biologicalSex: z.enum(BIOLOGICAL_SEXES, "Selecione o sexo biológico"),
    birthDate: birthDateText,
    unitSystem: z.enum(UNIT_SYSTEMS, "Selecione o sistema de medidas"),
    height: getHeightText(unitSystem),
    currentWeight: weightText,
    targetWeight: z
      .string()
      .refine(v => !v.trim() || weightText.safeParse(v).success, `Peso ${describeRange(unitSystem, "weight")}`),
    activityLevel: z.enum(ACTIVITY_LEVELS, "Selecione o nível de atividade"),
    timezone: z.string().min(1, "Selecione o fuso horário"),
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
  availableDaysPerWeek: z.number().int().min(1, "Escolha ao menos 1 dia").max(7),
  emphasizedMuscles: z.array(z.enum(EMPHASIZED_MUSCLES)).max(2, "Escolha no máximo 2 grupos musculares"),
})

export const createBodyMeasurementsSchema = (unitSystem: UnitSystem) => {
  const measureText = getMeasureText(unitSystem)

  return z.record(
    z.string(),
    z
      .string()
      .refine(
        value => !value.trim() || measureText.safeParse(value).success,
        `Medida ${describeRange(unitSystem, "measure")}`,
      ),
  )
}

type ProfileSchema = ReturnType<typeof createProfileSchema>

export type ProfileDraft = {
  [K in keyof z.input<ProfileSchema>]: z.input<ProfileSchema>[K] | undefined
}

export type DietPreferenceDraft = Partial<z.input<typeof dietPreferenceSchema>> &
  Pick<z.input<typeof dietPreferenceSchema>, "mealsPerDay" | "restrictions" | "allergies">

export type WorkoutPreferenceDraft = z.input<typeof workoutPreferenceSchema>

export type BodyMeasurementsDraft = Partial<Record<EmphasizedMuscle, string>>
