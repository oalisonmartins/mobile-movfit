import { z } from "zod"
import { hasAtMostDecimalPlaces } from "@/utils/numbers/has-at-most-decimal-places"
import { parseDecimal } from "@/utils/numbers/parse-decimal"

const MAX_DECIMAL_PLACES = 2

export const decimalText = (
  label: string,
  min: number,
  max: number,
  unit: string,
) => {
  return z
    .string()
    .trim()
    .min(1, `Informe ${label}`)
    .transform(parseDecimal)
    .refine(value => Number.isFinite(value), "Informe um número")
    .refine(value => value >= min, `Mínimo de ${min} ${unit}`)
    .refine(value => value <= max, `Máximo de ${max} ${unit}`)
    .refine(
      value => hasAtMostDecimalPlaces(value, MAX_DECIMAL_PLACES),
      `Use no máximo ${MAX_DECIMAL_PLACES} casas decimais`,
    )
}
