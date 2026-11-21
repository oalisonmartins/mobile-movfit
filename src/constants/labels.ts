import { minutesToSeconds } from "date-fns"
import type { BodyMeasurementSite } from "@/enums/body-measurement"
import type { DietType } from "@/enums/diet"
import { ActivityLevel, BiologicalSex, Goal, UnitSystem } from "@/enums/profile"
import type {
  EmphasizedMuscle,
  ExperienceLevel,
  SessionsDuration,
  SetType,
  WeekDay,
  WorkoutPlanMode,
} from "@/enums/workout"
import type { SetTypeCategory } from "@/types/set-type"

export const BIOLOGICAL_SEX_LABELS: Record<BiologicalSex, string> = {
  MALE: "Masculino",
  FEMALE: "Feminino",
}

export const ACTIVITY_LEVEL_LABELS: Record<ActivityLevel, string> = {
  SEDENTARY: "Sedentário",
  LIGHTLY_ACTIVE: "Levemente ativo",
  MODERATELY_ACTIVE: "Moderadamente ativo",
  VERY_ACTIVE: "Muito ativo",
  EXTREMELY_ACTIVE: "Extremamente ativo",
}

export const ACTIVITY_LEVEL_DESCRIPTIONS: Record<ActivityLevel, string> = {
  SEDENTARY: "Pouco ou nenhum exercício",
  LIGHTLY_ACTIVE: "Exercício leve 1 a 3 vezes por semana",
  MODERATELY_ACTIVE: "Exercício moderado 3 a 5 vezes por semana",
  VERY_ACTIVE: "Exercício intenso 6 a 7 vezes por semana",
  EXTREMELY_ACTIVE: "Treino pesado diário ou trabalho físico",
}

export const WORKOUT_PLAN_MODE_LABELS: Record<WorkoutPlanMode, string> = {
  BASIC: "Básico",
  ADVANCED: "Avançado",
}

export const WORKOUT_PLAN_MODE_DESCRIPTIONS: Record<WorkoutPlanMode, string> = {
  BASIC: "Só séries padrão. Ideal para quem está começando.",
  ADVANCED: "Aquecimento, preparação, drop set e falha em cada série.",
}

export const UNIT_SYSTEM_LABELS: Record<UnitSystem, string> = {
  METRIC: "Métrico (kg, cm, ml)",
  IMPERIAL: "Imperial (lb, in, fl oz)",
}

export const GOAL_LABELS: Record<Goal, string> = {
  LOSE_FAT: "Perder gordura",
  GAIN_MUSCLE: "Ganhar massa muscular",
  RECOMPOSITION: "Recomposição corporal",
  MAINTENANCE: "Manutenção",
}

export const GOAL_DESCRIPTIONS: Record<Goal, string> = {
  LOSE_FAT: "Reduzir gordura com déficit calórico, preservando músculo.",
  GAIN_MUSCLE: "Ganhar massa com superávit calórico controlado.",
  RECOMPOSITION: "Perder gordura e ganhar músculo ao mesmo tempo.",
  MAINTENANCE: "Manter o peso atual e a composição corporal.",
}

export const DIET_TYPE_LABELS: Record<DietType, string> = {
  STANDARD: "Clássica",
  VEGETARIAN: "Vegetariana",
  VEGAN: "Vegana",
  PESCATARIAN: "Pescetariana",
  KETO: "Keto",
  LOW_CARB: "Low carb",
  MEDITERRANEAN: "Mediterrânea",
}

export const EXPERIENCE_LEVEL_LABELS: Record<ExperienceLevel, string> = {
  BEGINNER: "Iniciante",
  INTERMEDIATE: "Intermediário",
  ADVANCED: "Avançado",
}

export const SESSIONS_DURATION_LABELS: Record<SessionsDuration, string> = {
  SHORT: "Curta (até 40 min)",
  MEDIUM: "Média (40–70 min)",
  LONG: "Longa (70+ min)",
}

export const SESSIONS_DURATION_SECONDS: Record<SessionsDuration, number> = {
  SHORT: minutesToSeconds(40),
  MEDIUM: minutesToSeconds(70),
  LONG: minutesToSeconds(100),
}

export const MUSCLE_LABELS: Record<EmphasizedMuscle, string> = {
  CHEST: "Peito",
  BACK: "Costas",
  SHOULDERS: "Ombros",
  BICEPS: "Bíceps",
  TRICEPS: "Tríceps",
  FOREARMS: "Antebraços",
  CORE: "Core",
  GLUTES: "Glúteos",
  QUADRICEPS: "Quadríceps",
  HAMSTRINGS: "Posterior",
  CALVES: "Panturrilhas",
  LOWER_BACK: "Lombar",
}

export const BODY_MEASUREMENT_SITE_LABELS: Record<BodyMeasurementSite, string> =
  {
    ...MUSCLE_LABELS,
    NECK: "Pescoço",
    ABDOMEN: "Abdômen",
    WAIST: "Cintura",
    HIPS: "Quadril",
  }

export const WEEK_DAY_LABELS: Record<WeekDay, string> = {
  MONDAY: "Segunda-feira",
  TUESDAY: "Terça-feira",
  WEDNESDAY: "Quarta-feira",
  THURSDAY: "Quinta-feira",
  FRIDAY: "Sexta-feira",
  SATURDAY: "Sábado",
  SUNDAY: "Domingo",
}

export const WEEK_DAY_SHORT_LABELS: Record<WeekDay, string> = {
  MONDAY: "SEG",
  TUESDAY: "TER",
  WEDNESDAY: "QUA",
  THURSDAY: "QUI",
  FRIDAY: "SEX",
  SATURDAY: "SÁB",
  SUNDAY: "DOM",
}

export const SET_TYPE_LABELS: Record<SetType, string> = {
  WARM_UP: "Aquecimento",
  FEEDER: "Preparatória",
  NORMAL: "Válida",
  DROP_SET: "Drop-set",
  FAILURE: "Até a falha",
}

export const SET_TYPE_DESCRIPTIONS: Record<SetType, string> = {
  WARM_UP: "Carga leve para aquecer a articulação",
  FEEDER: "Aproximação da carga de trabalho, sem fadiga",
  NORMAL: "Série de trabalho que conta para a evolução",
  DROP_SET: "Reduz a carga logo após a série, sem descanso",
  FAILURE: "Repetições até não conseguir mais",
}

export const SET_TYPE_CATEGORY_LABELS: Record<SetTypeCategory, string> = {
  preparation: "Preparação",
  working: "Trabalho",
  technique: "Técnica",
}

export const LANGUAGE_OPTIONS = [
  {
    value: "pt-BR",
    label: "Português (BR)",
  },
  {
    value: "en-US",
    label: "English (US)",
  },
] as const
