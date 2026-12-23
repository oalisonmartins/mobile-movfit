import { DIET_TYPES } from "@/application/adapters/diet"
import {
  ACTIVITY_LEVELS,
  BIOLOGICAL_SEXES,
  UNIT_SYSTEMS,
} from "@/application/adapters/profile"
import {
  EMPHASIZED_MUSCLES,
  EXPERIENCE_LEVELS,
} from "@/application/adapters/workout"
import { toOptions } from "@/shared/helpers/to-options"
import {
  ACTIVITY_LEVEL_DESCRIPTIONS,
  ACTIVITY_LEVEL_LABELS,
  BIOLOGICAL_SEX_LABELS,
  DIET_TYPE_LABELS,
  EXPERIENCE_LEVEL_LABELS,
  MUSCLE_LABELS,
  UNIT_SYSTEM_LABELS,
} from "./labels"

const RESTRICTIONS = [
  "Sem lactose",
  "Sem glúten",
  "Sem açúcar",
  "Baixo sódio",
  "Sem carne vermelha",
]

const ALLERGIES = [
  "Amendoim",
  "Frutos do mar",
  "Ovo",
  "Soja",
  "Castanhas",
  "Leite",
]

export const BIOLOGICAL_SEX_OPTIONS = toOptions(
  BIOLOGICAL_SEXES,
  BIOLOGICAL_SEX_LABELS,
)

export const ACTIVITY_OPTIONS = toOptions(
  ACTIVITY_LEVELS,
  ACTIVITY_LEVEL_LABELS,
  ACTIVITY_LEVEL_DESCRIPTIONS,
)

export const UNIT_SYSTEM_OPTIONS = toOptions(UNIT_SYSTEMS, UNIT_SYSTEM_LABELS)

export const DIET_TYPE_OPTIONS = toOptions(DIET_TYPES, DIET_TYPE_LABELS)

export const EXPERIENCE_LEVEL_OPTIONS = toOptions(
  EXPERIENCE_LEVELS,
  EXPERIENCE_LEVEL_LABELS,
)

export const MUSCLE_OPTIONS = toOptions(EMPHASIZED_MUSCLES, MUSCLE_LABELS)

export const RESTRICTION_OPTIONS = toOptions(RESTRICTIONS)

export const ALLERGY_OPTIONS = toOptions(ALLERGIES)
