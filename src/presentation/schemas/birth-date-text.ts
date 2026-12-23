import { differenceInYears } from "date-fns"
import { z } from "zod"
import { nowInTimezone } from "@/application/helpers/dates/now-in-timezone"
import { parseApiDate } from "@/application/helpers/dates/parse-api-date"
import { parseInputDate } from "@/application/helpers/dates/parse-input-date"
import { MAX_AGE, MIN_AGE } from "@/presentation/constants/profile"
import { INPUT_DATE_FORMAT } from "@/shared/constants/date-formats"

export const birthDateTextSchema = z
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
