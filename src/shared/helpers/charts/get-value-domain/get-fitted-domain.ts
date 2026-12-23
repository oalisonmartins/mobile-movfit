import { getNiceStep } from "@/shared/helpers/charts/get-nice-step"
import { buildTicks } from "./build-ticks"
import { ValueDomain, ValueDomainInput } from "./types"

export function getFittedDomain({
  values,
  tickCount,
}: ValueDomainInput): ValueDomain {
  const lowestValue = Math.min(...values)
  const highestValue = Math.max(...values)
  const range = highestValue - lowestValue
  const step = getNiceStep(
    range > 0 ? range / tickCount : Math.abs(highestValue) * 0.1 || 1,
  )
  const minimum = Math.floor(lowestValue / step) * step
  const maximum = Math.ceil(highestValue / step) * step
  const paddedMaximum = maximum === minimum ? maximum + step : maximum

  const ticks = buildTicks(minimum, paddedMaximum, step)

  return {
    minimum,
    maximum: paddedMaximum,
    ticks,
  }
}
