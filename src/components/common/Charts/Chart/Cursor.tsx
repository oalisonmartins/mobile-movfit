import { Line } from "react-native-svg"
import { useTheme } from "@/contexts/theme"
import { useChart } from "./context"

const CURSOR_OPACITY = 0.5

export const Cursor = () => {
  const { colors } = useTheme()
  const { layout, hasBoundaryGap, activeIndex } = useChart()

  if (activeIndex === null || hasBoundaryGap) return null

  const positionX = layout.getX(activeIndex)

  return (
    <Line
      x1={positionX}
      x2={positionX}
      y1={0}
      y2={layout.bounds.bottom}
      stroke={colors.chart.pointer}
      strokeOpacity={CURSOR_OPACITY}
      strokeWidth={1}
    />
  )
}
