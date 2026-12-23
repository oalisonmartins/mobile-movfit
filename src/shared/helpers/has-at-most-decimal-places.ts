import { FLOATING_POINT_TOLERANCE } from "@/shared/constants/schemas/decimal-text"

export function hasAtMostDecimalPlaces(value: number, decimalPlaces: number) {
  const factor = 10 ** decimalPlaces

  if (
    Math.abs(value * factor - Math.round(value * factor)) <
    FLOATING_POINT_TOLERANCE
  ) {
    return true
  }

  return false
}
