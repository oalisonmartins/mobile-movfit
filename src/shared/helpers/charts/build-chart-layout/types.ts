import { ChartScale } from "@/shared/helpers/charts/get-value-domain/types"

export type ChartLayoutInput = {
  formatTick: (value: number) => string
  width: number
  height: number
  labels: string[]
  values: number[]
  scale: ChartScale
  maximum?: number
  hasBoundaryGap: boolean
}

export type ChartBounds = {
  left: number
  right: number
  top: number
  bottom: number
}

export interface ChartLayout {
  bounds: ChartBounds
  ticks: number[]
  categoryStep: number
  categoryLabelInterval: number
  categoryLabelY: number
  formatTick: (value: number) => string
  getX: (index: number) => number
  getY: (value: number) => number
  getIndexAt: (positionX: number) => number
}
