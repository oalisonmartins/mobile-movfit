import { PlotPoint } from "./to-plot-points/types"

export const getPolylineLength = (points: PlotPoint[]) => {
  return points.slice(1).reduce((length, [x, y], index) => {
    const [previousX, previousY] = points[index]

    return length + Math.hypot(x - previousX, y - previousY)
  }, 0)
}
