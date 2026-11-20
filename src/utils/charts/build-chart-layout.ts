import { formatNumber } from "../numbers/format-number"
import { estimateTextWidth } from "./estimate-text-width"
import { ChartScale, getValueDomain } from "./get-value-domain"

export const CHART_AXIS_FONT_SIZE = 10

const TICK_COUNT = 3
const PLOT_TOP = 16
const VALUE_LABEL_MARGIN = 10
const CATEGORY_LABEL_MARGIN = 10
const CATEGORY_LABEL_GAP = 8

interface ChartLayoutInput {
  width: number
  height: number
  labels: string[]
  values: number[]
  scale: ChartScale
  maximum?: number
  hasBoundaryGap: boolean
}

export interface ChartBounds {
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

const formatTick = (value: number) => formatNumber(value, 1)

const clampIndex = (index: number, count: number) =>
  Math.min(Math.max(index, 0), count - 1)

export const buildChartLayout = ({
  width,
  height,
  labels,
  values,
  scale,
  maximum,
  hasBoundaryGap,
}: ChartLayoutInput): ChartLayout => {
  const domain = getValueDomain({
    values,
    scale,
    maximum,
    tickCount: TICK_COUNT,
  })
  const valueLabelWidth = Math.max(
    0,
    ...domain.ticks.map(tick =>
      estimateTextWidth(formatTick(tick), CHART_AXIS_FONT_SIZE),
    ),
  )
  const firstLabelWidth = estimateTextWidth(
    labels[0] ?? "",
    CHART_AXIS_FONT_SIZE,
  )
  const lastLabelWidth = estimateTextWidth(
    labels.at(-1) ?? "",
    CHART_AXIS_FONT_SIZE,
  )
  const widestLabelWidth = Math.max(
    0,
    ...labels.map(label => estimateTextWidth(label, CHART_AXIS_FONT_SIZE)),
  )

  const left = hasBoundaryGap ? 0 : firstLabelWidth / 2
  const valueLabelSpace =
    valueLabelWidth > 0 ? valueLabelWidth + VALUE_LABEL_MARGIN : 0
  const right =
    width - Math.max(valueLabelSpace, hasBoundaryGap ? 0 : lastLabelWidth / 2)
  const bottom = height - CATEGORY_LABEL_MARGIN - CHART_AXIS_FONT_SIZE * 1.4
  const plotWidth = Math.max(right - left, 1)
  const categoryCount = Math.max(labels.length, 1)

  const categoryStep = hasBoundaryGap
    ? plotWidth / categoryCount
    : plotWidth / Math.max(categoryCount - 1, 1)
  const domainRange = domain.maximum - domain.minimum || 1

  const getX = (index: number) => {
    if (hasBoundaryGap) return left + categoryStep * (index + 0.5)
    if (categoryCount === 1) return left + plotWidth / 2

    return left + categoryStep * index
  }

  const getY = (value: number) =>
    bottom - ((value - domain.minimum) / domainRange) * (bottom - PLOT_TOP)

  const getIndexAt = (positionX: number) => {
    const offset = positionX - left
    const index = hasBoundaryGap
      ? Math.floor(offset / categoryStep)
      : Math.round(offset / categoryStep)

    return clampIndex(index, categoryCount)
  }

  return {
    bounds: { left, right, top: PLOT_TOP, bottom },
    ticks: domain.ticks.filter(tick => tick <= domain.maximum),
    categoryStep,
    categoryLabelInterval: Math.max(
      1,
      Math.ceil((widestLabelWidth + CATEGORY_LABEL_GAP) / categoryStep),
    ),
    categoryLabelY: bottom + CATEGORY_LABEL_MARGIN + CHART_AXIS_FONT_SIZE,
    formatTick,
    getX,
    getY,
    getIndexAt,
  }
}
