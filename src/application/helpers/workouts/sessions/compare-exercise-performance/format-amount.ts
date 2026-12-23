import { formatDecimal } from "@/application/helpers/numbers/format-decimal"

export function formatAmount(value: number, unit: string) {
  // biome-ignore format: ternário legível
  const sign = value > 0
    ? "+"
    : "−"

  // biome-ignore format: ternário legível
  const fractionDigits = Number.isInteger(value)
    ? 0
    : 1

  return `${sign}${formatDecimal(Math.abs(value), fractionDigits)} ${unit}`
}
