import { differenceInYears } from "date-fns"
import { z } from "zod"
import { MEASUREMENT_RANGES } from "@/constants/body-measurement"
import { INPUT_DATE_FORMAT } from "@/constants/dates/formats"
import { MAX_AGE, MIN_AGE } from "@/constants/profile"
import { UNIT_LABELS } from "@/constants/units"
import type { UnitSystem } from "@/domain/enums/profile"
import { nowInTimezone } from "@/utils/dates/now-in-timezone"
import { parseApiDate } from "@/utils/dates/parse-api-date"
import { parseInputDate } from "@/utils/dates/parse-input-date"
import { decimalText } from "./decimal-text"

export const weightText = (unitSystem: UnitSystem) => {
  const { min, max } = MEASUREMENT_RANGES[unitSystem].weight

  return decimalText("o peso", min, max, UNIT_LABELS[unitSystem].weight)
}

export const heightText = (unitSystem: UnitSystem) => {
  const { min, max } = MEASUREMENT_RANGES[unitSystem].height
  const unit = UNIT_LABELS[unitSystem].length

  return decimalText("a altura", min, max, unit).refine(
    Number.isInteger,
    `Use um valor inteiro em ${unit}`,
  )
}

export const measurementText = (unitSystem: UnitSystem) => {
  const { min, max } = MEASUREMENT_RANGES[unitSystem].measure

  return decimalText("a medida", min, max, UNIT_LABELS[unitSystem].length)
}

export const birthDateText = z
  .string()
  .trim()
  .nonempty("Informe sua data de nascimento")
  .check(({ value, issues }) => {
    const birthDate = parseInputDate(value)

    if (birthDate === null) {
      issues.push({
        code: "invalid_format",
        format: INPUT_DATE_FORMAT,
        message: `Informe uma data válida (${INPUT_DATE_FORMAT.toLowerCase()})`,
        input: value,
      })
      return
    }

    const age = differenceInYears(nowInTimezone(), parseApiDate(birthDate))

    if (age < MIN_AGE) {
      issues.push({
        code: "too_small",
        origin: "number",
        minimum: MIN_AGE,
        inclusive: true,
        message: `Você precisa ter no mínimo ${MIN_AGE} anos`,
        input: value,
      })
    }
    if (age > MAX_AGE) {
      issues.push({
        code: "too_big",
        origin: "number",
        maximum: MAX_AGE,
        inclusive: true,
        message: `Idade máxima permitida é ${MAX_AGE} anos`,
        input: value,
      })
    }
  })
