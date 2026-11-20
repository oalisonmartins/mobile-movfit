import { getNiceStep } from "./get-nice-step"

export type ChartScale = "fit" | "zero" | "padded"

interface ValueDomainInput {
  values: number[]
  scale: ChartScale
  maximum?: number
  tickCount: number
}

export interface ValueDomain {
  minimum: number
  maximum: number
  ticks: number[]
}

const buildTicks = (minimum: number, maximum: number, step: number) => {
  const ticks: number[] = []
  const precision = 1e-9 * step

  for (let tick = minimum; tick <= maximum + precision; tick += step) {
    ticks.push(Number(tick.toFixed(10)))
  }

  return ticks
}

const getZeroBasedDomain = ({
  values,
  maximum,
  tickCount,
}: ValueDomainInput): ValueDomain => {
  const highestValue = Math.max(0, ...values)
  const domainMaximum = maximum && maximum > 0 ? maximum : highestValue || 1
  const step = getNiceStep(domainMaximum / tickCount)

  return {
    minimum: 0,
    maximum: domainMaximum,
    ticks: buildTicks(0, domainMaximum, step),
  }
}

const getFittedDomain = ({
  values,
  tickCount,
}: ValueDomainInput): ValueDomain => {
  const lowestValue = Math.min(...values)
  const highestValue = Math.max(...values)
  const range = highestValue - lowestValue
  const step = getNiceStep(
    range > 0 ? range / tickCount : Math.abs(highestValue) * 0.1 || 1,
  )
  const minimum = Math.floor(lowestValue / step) * step
  const maximum = Math.ceil(highestValue / step) * step
  const paddedMaximum = maximum === minimum ? maximum + step : maximum

  return {
    minimum,
    maximum: paddedMaximum,
    ticks: buildTicks(minimum, paddedMaximum, step),
  }
}

const PADDED_RANGE_RATIO = 1.5
const PADDED_MINIMUM_SPREAD_RATIO = 0.05

const getPaddedDomain = ({ values }: ValueDomainInput): ValueDomain => {
  const lowestValue = Math.min(...values)
  const highestValue = Math.max(...values)
  const spread =
    Math.max(
      highestValue - lowestValue,
      Math.abs(highestValue) * PADDED_MINIMUM_SPREAD_RATIO,
    ) || 1
  const minimum = Math.max(0, lowestValue - spread * PADDED_RANGE_RATIO)

  return { minimum, maximum: highestValue, ticks: [] }
}

export const getValueDomain = (input: ValueDomainInput): ValueDomain => {
  if (input.values.length === 0)
    return { minimum: 0, maximum: 1, ticks: [0, 1] }

  if (input.scale === "zero") return getZeroBasedDomain(input)
  if (input.scale === "padded") return getPaddedDomain(input)

  return getFittedDomain(input)
}
