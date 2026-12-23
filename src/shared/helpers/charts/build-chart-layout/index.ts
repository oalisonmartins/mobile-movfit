import {
  CATEGORY_LABEL_GAP,
  CATEGORY_LABEL_MARGIN,
  CHART_AXIS_FONT_SIZE,
  PLOT_TOP,
  TICK_COUNT,
  VALUE_LABEL_MARGIN,
} from "@/shared/constants/charts/layout"
import { estimateTextWidth } from "@/shared/helpers/charts/estimate-text-width"
import { getValueDomain } from "@/shared/helpers/charts/get-value-domain"
import { clampIndex } from "./clamp-index"

import { ChartLayout, ChartLayoutInput } from "./types"

export function buildChartLayout({
  formatTick,
  width,
  height,
  labels,
  values,
  scale,
  maximum,
  hasBoundaryGap,
}: ChartLayoutInput): ChartLayout {
  const domain = getValueDomain({
    values,
    scale,
    maximum,
    tickCount: TICK_COUNT,
  })

  const valueLabelWidth = Math.max(
    0,
    ...domain.ticks.map(tick => {
      return estimateTextWidth(formatTick(tick), CHART_AXIS_FONT_SIZE)
    }),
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
    ...labels.map(label => {
      return estimateTextWidth(label, CHART_AXIS_FONT_SIZE)
    }),
  )

  // biome-ignore format: manter ternário legível
  const left = hasBoundaryGap
    ? 0
    : firstLabelWidth / 2

  // biome-ignore format: manter ternário legível
  const valueLabelSpace = valueLabelWidth > 0
    ? valueLabelWidth + VALUE_LABEL_MARGIN
    : 0

  const rightSpace = hasBoundaryGap ? 0 : lastLabelWidth / 2
  const right = width - Math.max(valueLabelSpace, rightSpace)
  const bottom = height - CATEGORY_LABEL_MARGIN - CHART_AXIS_FONT_SIZE * 1.4
  const plotWidth = Math.max(right - left, 1)
  const categoryCount = Math.max(labels.length, 1)

  const categoryStep = hasBoundaryGap
    ? plotWidth / categoryCount
    : plotWidth / Math.max(categoryCount - 1, 1)

  const domainRange = domain.maximum - domain.minimum || 1

  const bounds = { left, right, top: PLOT_TOP, bottom }
  const ticks = domain.ticks.filter(tick => {
    return tick <= domain.maximum
  })
  const categoryLabelY = bottom + CATEGORY_LABEL_MARGIN + CHART_AXIS_FONT_SIZE
  const categoryLabelInterval = Math.max(
    1,
    Math.ceil((widestLabelWidth + CATEGORY_LABEL_GAP) / categoryStep),
  )

  function getX(index: number) {
    if (hasBoundaryGap) {
      return left + categoryStep * (index + 0.5)
    }

    if (categoryCount === 1) {
      return left + plotWidth / 2
    }

    return left + categoryStep * index
  }

  function getY(value: number) {
    return (
      bottom - ((value - domain.minimum) / domainRange) * (bottom - PLOT_TOP)
    )
  }

  function getIndexAt(xPosition: number) {
    const offset = xPosition - left

    const index = hasBoundaryGap
      ? Math.floor(offset / categoryStep)
      : Math.round(offset / categoryStep)

    return clampIndex(index, categoryCount)
  }

  return {
    bounds,
    ticks,
    categoryStep,
    categoryLabelInterval,
    categoryLabelY,
    formatTick,
    getX,
    getY,
    getIndexAt,
  }
}
