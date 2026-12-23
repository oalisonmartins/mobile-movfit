import { z } from "zod"
import { MAX_DECIMAL_PLACES } from "@/shared/constants/schemas/decimal-text"
import { hasAtMostDecimalPlaces } from "@/shared/helpers/has-at-most-decimal-places"
import { parseDecimal } from "@/shared/helpers/parse-decimal"

export function decimalTextSchema(
  label: string,
  min: number,
  max: number,
  unit: string,
) {
  return z
    .string()
    .trim()
    .min(1, `Informe ${label}`)
    .transform(parseDecimal)
    .refine(value => {
      return Number.isFinite(value)
    }, "Informe um número")
    .refine(value => {
      return value >= min
    }, `Mínimo de ${min} ${unit}`)
    .refine(value => {
      return value <= max
    }, `Máximo de ${max} ${unit}`)
    .refine(value => {
      return hasAtMostDecimalPlaces(value, MAX_DECIMAL_PLACES)
    }, `Use no máximo ${MAX_DECIMAL_PLACES} casas decimais`)
}
