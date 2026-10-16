import { differenceInYears } from "date-fns"
import { z } from "zod"
import { MAX_AGE, MIN_AGE } from "@/constants/profile"
import { nowInTimezone } from "@/utils/dates/now-in-timezone"
import { parseApiDate } from "@/utils/dates/parse-api-date"
import { parseInputDate } from "@/utils/dates/parse-input-date"
import { decimalText } from "./decimal-text"

export const weightText = decimalText("o peso", 20, 400, "kg")

export const heightText = decimalText("a altura", 100, 250, "cm").refine(Number.isInteger, "Use um valor inteiro em cm")

export const measureText = decimalText("a medida", 1, 300, "cm")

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
