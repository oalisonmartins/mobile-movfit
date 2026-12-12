import { minutesToSeconds } from "date-fns"
import type { BodyMeasurementSite } from "@/domain/enums/body-measurement"
import type { DietType } from "@/domain/enums/diet"
import type { ReproductiveStatus } from "@/domain/enums/health"
import type { ConfidenceLevel } from "@/domain/enums/macro-target"
import {
  ActivityLevel,
  BiologicalSex,
  Goal,
  SweatLevel,
  UnitSystem,
  WeightChangePace,
} from "@/domain/enums/profile"
import type {
  EmphasizedMuscle,
  ExperienceLevel,
  SessionsDuration,
  SetType,
  TrainingStyle,
  WeekDay,
} from "@/domain/enums/workout"
import type { SetTypeCategory } from "@/domain/types/set-type"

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

export const CONFIDENCE_LEVEL_LABELS: Record<ConfidenceLevel, string> = {
  LOW: "Básica",
  MEDIUM: "Boa",
  HIGH: "Alta",
}

export const TRAINING_STYLE_LABELS: Record<TrainingStyle, string> = {
  STRENGTH: "Musculação",
  CARDIO: "Corrida, bike ou cardio",
  MIXED: "Um pouco de cada",
}

export const TRAINING_STYLE_DESCRIPTIONS: Record<TrainingStyle, string> = {
  STRENGTH: "Pesos, máquinas ou peso do corpo",
  CARDIO: "Atividades longas e contínuas",
  MIXED: "Funcional, crossfit ou alternando os dois",
}

export const SWEAT_LEVEL_LABELS: Record<SweatLevel, string> = {
  LOW: "Pouco",
  MEDIUM: "Normal",
  HIGH: "Muito",
}

export const SWEAT_LEVEL_DESCRIPTIONS: Record<SweatLevel, string> = {
  LOW: "A roupa quase não molha",
  MEDIUM: "Molha em algumas partes",
  HIGH: "A roupa fica encharcada",
}

export const WEIGHT_CHANGE_PACE_LABELS: Record<WeightChangePace, string> = {
  SLOW: "Tranquilo",
  MODERATE: "Equilibrado",
  FAST: "Acelerado",
}

export const WEIGHT_CHANGE_PACE_DESCRIPTIONS: Record<WeightChangePace, string> =
  {
    SLOW: "Mais fácil de manter no dia a dia",
    MODERATE: "O ritmo que funciona para a maioria",
    FAST: "Resultado mais rápido, com mais disciplina",
  }

export const REPRODUCTIVE_STATUS_LABELS: Record<ReproductiveStatus, string> = {
  NONE: "Nenhum",
  PREGNANT: "Gestante",
  LACTATING: "Amamentando",
}
