import { differenceInYears } from "date-fns"
import { z } from "zod"
import { MAX_AGE, MIN_AGE } from "@/constants/profile"
import { UNIT_LABELS } from "@/constants/units"
import type { UnitSystem } from "@/enums/profile"
import { nowInTimezone } from "@/utils/dates/now-in-timezone"
import { parseApiDate } from "@/utils/dates/parse-api-date"
import { parseInputDate } from "@/utils/dates/parse-input-date"
import { decimalText } from "./decimal-text"

interface Range {
  min: number
  max: number
}

export const MEASUREMENT_RANGES: Record<UnitSystem, Record<"weight" | "height" | "measure", Range>> = {
  METRIC: {
    weight: { min: 20, max: 400 },
    height: { min: 100, max: 250 },
    measure: { min: 1, max: 300 },
  },
  IMPERIAL: {
    weight: { min: 44, max: 880 },
    height: { min: 39, max: 98 },
    measure: { min: 0.4, max: 118 },
  },
}

export const getWeightText = (unitSystem: UnitSystem) => {
  const { min, max } = MEASUREMENT_RANGES[unitSystem].weight

  return decimalText("o peso", min, max, UNIT_LABELS[unitSystem].weight)
}

export const getHeightText = (unitSystem: UnitSystem) => {
  const { min, max } = MEASUREMENT_RANGES[unitSystem].height
  const unit = UNIT_LABELS[unitSystem].length

  return decimalText("a altura", min, max, unit).refine(Number.isInteger, `Use um valor inteiro em ${unit}`)
}

export const getMeasureText = (unitSystem: UnitSystem) => {
  const { min, max } = MEASUREMENT_RANGES[unitSystem].measure

  return decimalText("a medida", min, max, UNIT_LABELS[unitSystem].length)
}

export const birthDateText = z
  .string()
  .refine(value => {
    return parseInputDate(value) !== null
  }, "Informe uma data válida (DD/MM/AAAA)")
  .refine(value => {
    const birthDate = parseInputDate(value)

    if (!birthDate) {
      return false
    }

    const age = differenceInYears(nowInTimezone(), parseApiDate(birthDate))

    return age >= MIN_AGE && age <= MAX_AGE
  }, `Você precisa ter entre ${MIN_AGE} e ${MAX_AGE} anos`)
