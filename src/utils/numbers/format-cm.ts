import { formatDecimal } from "./format-decimal"

export const formatCm = (value: number, fractionDigits = 1) => {
  return `${formatDecimal(value, fractionDigits)} cm`
}
