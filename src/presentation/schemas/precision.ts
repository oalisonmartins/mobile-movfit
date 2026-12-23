import { z } from "zod"
import {
  BODY_FAT_PERCENTAGE_RANGE,
  TARGET_DATE_MAX_YEARS,
  WEEKLY_CARDIO_MINUTES_RANGE,
} from "@/application/adapters/progress"
import { isWithinNextYears } from "@/application/helpers/dates/is-within-next-years"
import { parseInputDate } from "@/application/helpers/dates/parse-input-date"
import type { PrecisionField } from "@/presentation/constants/precision"
import { PRECISION_COPY } from "@/presentation/copies/screens/precision"
import type { ChoiceField } from "@/presentation/helpers/is-choice-field"
import { parseInteger } from "@/shared/helpers/numbers/parse-integer"
import { parseDecimal } from "@/shared/helpers/parse-decimal"

export type ValueField = Exclude<PrecisionField, ChoiceField>

export const precisionSchemas = {
  bodyFatPercentage: z
    .string()
    .trim()
    .regex(/^\d+(?:[.,]\d+)?$/)
    .transform(value => {
      return parseDecimal(value)
    })
    .pipe(
      z
        .number()
        .min(BODY_FAT_PERCENTAGE_RANGE.min)
        .max(BODY_FAT_PERCENTAGE_RANGE.max),
    ),
  weeklyCardioMinutes: z
    .string()
    .trim()
    .regex(/^\d+$/)
    .transform(value => {
      return parseInteger(value)
    })
    .pipe(
      z
        .number()
        .int()
        .min(WEEKLY_CARDIO_MINUTES_RANGE.min)
        .max(WEEKLY_CARDIO_MINUTES_RANGE.max),
    ),
  targetDate: z
    .string()
    .trim()
    .transform((input, ctx) => {
      const date = parseInputDate(input)
      if (!date || !isWithinNextYears(date, TARGET_DATE_MAX_YEARS)) {
        ctx.addIssue({
          code: "custom",
          message: PRECISION_COPY.fields.targetDate.invalid,
        })
        return z.NEVER
      }
      return date
    }),
} satisfies Record<ValueField, z.ZodType>
