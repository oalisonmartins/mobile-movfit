import { formatDecimal } from "./format-decimal"

export const formatKg = (value: number, fractionDigits = 1) => {
  return `${formatDecimal(value, fractionDigits)} kg`
}
