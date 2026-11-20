import { formatDecimal } from "./format-decimal"

export const formatSigned = (
  value: number,
  unit: string,
  fractionDigits = 1,
) => {
  const absoluteValue = formatDecimal(Math.abs(value), fractionDigits)

  if (value === 0) {
    return `${absoluteValue} ${unit}`
  }

  const sign = value < 0 ? "−" : "+"

  return `${sign}${absoluteValue} ${unit}`
}
