import { PlotPoint } from "@/shared/helpers/charts/to-plot-points/types"

export function getPolylineLength(points: PlotPoint[]) {
  return points.slice(1).reduce((length, [x, y], index) => {
    const [previousX, previousY] = points[index]

    return length + Math.hypot(x - previousX, y - previousY)
  }, 0)
}
