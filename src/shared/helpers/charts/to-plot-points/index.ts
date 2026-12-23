import { ChartLayout } from "@/shared/helpers/charts/build-chart-layout/types"
import { PlotPoint } from "./types"

export function toPlotPoints(values: (number | null)[], layout: ChartLayout) {
  return values.flatMap((value, index): PlotPoint[] => {
    if (value === null) {
      return []
    }

    return [[layout.getX(index), layout.getY(value)]]
  })
}
