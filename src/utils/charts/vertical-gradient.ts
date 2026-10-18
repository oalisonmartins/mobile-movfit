import { LinearGradientObject } from "echarts"
import { withAlpha } from "../colors/with-alpha"

export const verticalGradient = (color: string, fromOpacity: number, toOpacity: number): LinearGradientObject => {
  return {
    type: "linear",
    x: 0,
    y: 0,
    x2: 0,
    y2: 1,
    colorStops: [
      { offset: 0, color: withAlpha(color, fromOpacity) },
      { offset: 1, color: withAlpha(color, toOpacity) },
    ],
  }
}
