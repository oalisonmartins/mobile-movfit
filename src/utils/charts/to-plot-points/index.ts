import { ChartLayout } from "../build-chart-layout/types"
import { PlotPoint } from "./types"

export const toPlotPoints = (
  values: (number | null)[],
  layout: ChartLayout,
) => {
  return values.flatMap((value, index): PlotPoint[] => {
    if (value === null) {
      return []
    }

    return [[layout.getX(index), layout.getY(value)]]
  })
}
