import {
  ACTIVITY_LEVELS,
  BIOLOGICAL_SEXES,
  DIET_GOALS,
  DIET_TYPES,
  EMPHASIZED_MUSCLES,
  EXPERIENCE_LEVELS,
  SESSIONS_DURATIONS,
  UNIT_SYSTEMS,
  WORKOUT_GOALS,
} from "@/api/types"
import type { Option } from "@/components/Inputs"
import { getDeviceTimezone } from "./format"
import {
  ACTIVITY_LEVEL_DESCRIPTIONS,
  ACTIVITY_LEVEL_LABELS,
  BIOLOGICAL_SEX_LABELS,
  DIET_GOAL_DESCRIPTIONS,
  DIET_GOAL_LABELS,
  DIET_TYPE_LABELS,
  EXPERIENCE_LEVEL_LABELS,
  MUSCLE_LABELS,
  SESSIONS_DURATION_LABELS,
  UNIT_SYSTEM_LABELS,
  WORKOUT_GOAL_LABELS,
} from "./labels"

const toOptions = <T extends string>(
  values: readonly T[],
  labels: Record<T, string>,
  descriptions?: Record<T, string>,
): Option<T>[] => values.map(value => ({ value, label: labels[value], description: descriptions?.[value] }))

export const BIOLOGICAL_SEX_OPTIONS = toOptions(BIOLOGICAL_SEXES, BIOLOGICAL_SEX_LABELS)
export const ACTIVITY_OPTIONS = toOptions(ACTIVITY_LEVELS, ACTIVITY_LEVEL_LABELS, ACTIVITY_LEVEL_DESCRIPTIONS)
export const UNIT_SYSTEM_OPTIONS = toOptions(UNIT_SYSTEMS, UNIT_SYSTEM_LABELS)
export const DIET_GOAL_OPTIONS = toOptions(DIET_GOALS, DIET_GOAL_LABELS, DIET_GOAL_DESCRIPTIONS)
export const DIET_TYPE_OPTIONS = toOptions(DIET_TYPES, DIET_TYPE_LABELS)
export const WORKOUT_GOAL_OPTIONS = toOptions(WORKOUT_GOALS, WORKOUT_GOAL_LABELS)
export const EXPERIENCE_LEVEL_OPTIONS = toOptions(EXPERIENCE_LEVELS, EXPERIENCE_LEVEL_LABELS)
export const SESSIONS_DURATION_OPTIONS = toOptions(SESSIONS_DURATIONS, SESSIONS_DURATION_LABELS)
export const MUSCLE_OPTIONS = toOptions(EMPHASIZED_MUSCLES, MUSCLE_LABELS)

/** Restrições e alergias comuns (o backend aceita texto livre) */
export const RESTRICTION_OPTIONS: Option[] = [
  "Sem lactose",
  "Sem glúten",
  "Sem açúcar",
  "Baixo sódio",
  "Sem carne vermelha",
].map(v => ({ value: v, label: v }))

export const ALLERGY_OPTIONS: Option[] = ["Amendoim", "Frutos do mar", "Ovo", "Soja", "Castanhas", "Leite"].map(v => ({
  value: v,
  label: v,
}))

const COMMON_TIMEZONES = [
  "America/Noronha",
  "America/Sao_Paulo",
  "America/Bahia",
  "America/Fortaleza",
  "America/Recife",
  "America/Belem",
  "America/Manaus",
  "America/Cuiaba",
  "America/Campo_Grande",
  "America/Porto_Velho",
  "America/Boa_Vista",
  "America/Rio_Branco",
  "America/Argentina/Buenos_Aires",
  "America/Santiago",
  "America/Bogota",
  "America/Lima",
  "America/Mexico_City",
  "America/New_York",
  "America/Chicago",
  "America/Denver",
  "America/Los_Angeles",
  "Europe/Lisbon",
  "Europe/London",
  "Europe/Madrid",
  "Europe/Paris",
  "Europe/Berlin",
  "Europe/Rome",
  "Africa/Luanda",
  "Africa/Maputo",
  "Asia/Tokyo",
  "Australia/Sydney",
  "UTC",
]

/** Fusos para o Combobox (usa a lista do Intl quando disponível) */
export const timezoneOptions = (): Option[] => {
  let zones: string[] = COMMON_TIMEZONES
  try {
    const intl = Intl as unknown as { supportedValuesOf?: (key: string) => string[] }
    const all = intl.supportedValuesOf?.("timeZone")
    if (all?.length) zones = all
  } catch {
    // fallback na lista comum
  }
  const device = getDeviceTimezone()
  return [...new Set([device, ...zones])].map(z => ({ value: z, label: z.replace(/_/g, " ") }))
}
