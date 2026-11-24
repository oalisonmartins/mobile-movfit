import { getNiceStep } from "../get-nice-step"
import { buildTicks } from "./build-ticks"
import { ValueDomain, ValueDomainInput } from "./types"

export const getZeroBasedDomain = ({
  values,
  maximum,
  tickCount,
}: ValueDomainInput): ValueDomain => {
  const highestValue = Math.max(0, ...values)
  const domainMaximum = maximum && maximum > 0 ? maximum : highestValue || 1
  const step = getNiceStep(domainMaximum / tickCount)

  const ticks = buildTicks(0, domainMaximum, step)

  return {
    minimum: 0,
    maximum: domainMaximum,
    ticks,
  }
}
