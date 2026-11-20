import { ChartLayout } from "./build-chart-layout"

export type PlotPoint = [x: number, y: number]

export const toPlotPoints = (
  values: (number | null)[],
  layout: ChartLayout,
) => {
  return values.flatMap((value, index): PlotPoint[] => {
    return value === null ? [] : [[layout.getX(index), layout.getY(value)]]
  })
}
