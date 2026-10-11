import type {
  ActivityLevel,
  BiologicalSex,
  DietGoal,
  DietType,
  EmphasizedMuscle,
  ExperienceLevel,
  SessionsDuration,
  UnitSystem,
  WeekDay,
  WorkoutGoal,
} from "@/api/types"

export const BIOLOGICAL_SEX_LABELS: Record<BiologicalSex, string> = { MALE: "Masculino", FEMALE: "Feminino" }

export const ACTIVITY_LEVEL_LABELS: Record<ActivityLevel, string> = {
  SEDENTARY: "Sedentário",
  LIGHTLY_ACTIVE: "Levemente ativo",
  MODERATELY_ACTIVE: "Moderadamente ativo",
  VERY_ACTIVE: "Muito ativo",
  EXTREMELY_ACTIVE: "Extremamente ativo",
}

export const ACTIVITY_LEVEL_DESCRIPTIONS: Record<ActivityLevel, string> = {
  SEDENTARY: "Pouco ou nenhum exercício",
  LIGHTLY_ACTIVE: "Exercício leve 1–3x por semana",
  MODERATELY_ACTIVE: "Exercício moderado 3–5x por semana",
  VERY_ACTIVE: "Exercício intenso 6–7x por semana",
  EXTREMELY_ACTIVE: "Treino pesado diário ou trabalho físico",
}

export const UNIT_SYSTEM_LABELS: Record<UnitSystem, string> = {
  METRIC: "Métrico (kg, cm, ml)",
  IMPERIAL: "Imperial (lb, in, fl oz)",
}

export const DIET_GOAL_LABELS: Record<DietGoal, string> = {
  BULKING: "Bulking",
  CUTTING: "Cutting",
  WEIGHT_LOSS: "Emagrecimento",
  MAINTENANCE: "Manutenção",
}

export const DIET_GOAL_DESCRIPTIONS: Record<DietGoal, string> = {
  BULKING: "Ganhar massa com superávit calórico controlado.",
  CUTTING: "Perder gordura preservando músculo.",
  WEIGHT_LOSS: "Reduzir o peso total com déficit moderado.",
  MAINTENANCE: "Manter o peso atual e a composição corporal.",
}

export const DIET_TYPE_LABELS: Record<DietType, string> = {
  STANDARD: "Padrão",
  VEGETARIAN: "Vegetariana",
  VEGAN: "Vegana",
  PESCATARIAN: "Pescetariana",
  KETO: "Keto",
  LOW_CARB: "Low carb",
  MEDITERRANEAN: "Mediterrânea",
}

export const WORKOUT_GOAL_LABELS: Record<WorkoutGoal, string> = {
  HYPERTROPHY: "Hipertrofia",
  CUTTING: "Cutting",
  FAT_LOSS: "Emagrecimento",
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
  SHORT: 40 * 60,
  MEDIUM: 70 * 60,
  LONG: 100 * 60,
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

export const LANGUAGE_OPTIONS = [
  { value: "pt-BR", label: "Português (BR)" },
  { value: "en-US", label: "English (US)" },
] as const

/** locale → chave de idioma dos alimentos ("pt" | "en" | "fr") */
export const languageFromLocale = (locale: string) => (locale.startsWith("pt") ? "pt" : "en")

export const joinLabels = (values: string[], empty = "Nenhuma") => (values.length ? values.join(", ") : empty)

export const pluralExercises = (count: number) => `${count} ${count === 1 ? "exercício" : "exercícios"}`
