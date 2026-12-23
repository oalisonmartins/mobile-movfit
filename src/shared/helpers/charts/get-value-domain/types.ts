export type ChartScale = "fit" | "zero" | "padded"

export type ValueDomainInput = {
  values: number[]
  scale: ChartScale
  maximum?: number
  tickCount: number
}

export type ValueDomain = {
  minimum: number
  maximum: number
  ticks: number[]
}
