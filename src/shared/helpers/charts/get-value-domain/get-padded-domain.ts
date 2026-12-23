import {
  PADDED_MINIMUM_SPREAD_RATIO,
  PADDED_RANGE_RATIO,
} from "@/shared/constants/charts/layout"
import { ValueDomain, ValueDomainInput } from "./types"

export function getPaddedDomain({ values }: ValueDomainInput): ValueDomain {
  const lowestValue = Math.min(...values)
  const highestValue = Math.max(...values)
  const spread =
    Math.max(
      highestValue - lowestValue,
      Math.abs(highestValue) * PADDED_MINIMUM_SPREAD_RATIO,
    ) || 1
  const minimum = Math.max(0, lowestValue - spread * PADDED_RANGE_RATIO)

  return {
    minimum,
    maximum: highestValue,
    ticks: [],
  }
}
