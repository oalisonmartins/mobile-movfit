import z from "zod"
import { DIET_TYPES } from "@/enums/diet"
import { ACTIVITY_LEVELS, BIOLOGICAL_SEXES, GOALS } from "@/enums/profile"
import { EMPHASIZED_MUSCLES, EmphasizedMuscle, EXPERIENCE_LEVELS, SESSIONS_DURATIONS } from "@/enums/workout"
import { birthDateText, heightText, measureText, weightText } from "./profile"

export const profileSchema = z.object({
  goal: z.enum(GOALS, "Selecione seu objetivo"),
  biologicalSex: z.enum(BIOLOGICAL_SEXES, "Selecione o sexo biológico"),
  birthDate: birthDateText,
  heightInCm: heightText,
  currentWeightInKg: weightText,
  targetWeightInKg: z.string().refine(v => !v.trim() || weightText.safeParse(v).success, "Peso entre 20 e 400 kg"),
  activityLevel: z.enum(ACTIVITY_LEVELS, "Selecione o nível de atividade"),
  timezone: z.string().min(1, "Selecione o fuso horário"),
  locale: z.string().min(2),
})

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

export const bodyMeasurementsSchema = z.record(
  z.string(),
  z.string().refine(value => !value.trim() || measureText.safeParse(value).success, "Medida entre 1 e 300 cm"),
)

export type ProfileDraft = {
  [K in keyof z.input<typeof profileSchema>]: z.input<typeof profileSchema>[K] | undefined
}

export type DietPreferenceDraft = Partial<z.input<typeof dietPreferenceSchema>> &
  Pick<z.input<typeof dietPreferenceSchema>, "mealsPerDay" | "restrictions" | "allergies">

export type WorkoutPreferenceDraft = z.input<typeof workoutPreferenceSchema>

export type BodyMeasurementsDraft = Partial<Record<EmphasizedMuscle, string>>
