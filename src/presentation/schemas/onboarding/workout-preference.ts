import z from "zod"
import {
  EMPHASIZED_MUSCLES,
  EXPERIENCE_LEVELS,
  SESSIONS_DURATIONS,
} from "@/application/adapters/workout"
import { WEEK_DAYS } from "@/shared/enums/week-day"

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

export type WorkoutPreferenceSchema = z.infer<typeof workoutPreferenceSchema>
export type DraftWorkoutPreferenceSchema = WorkoutPreferenceSchema
