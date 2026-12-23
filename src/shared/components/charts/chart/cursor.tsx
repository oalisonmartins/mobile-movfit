import { Line } from "react-native-svg"
import { useUnistyles } from "react-native-unistyles"
import { CURSOR_OPACITY } from "@/shared/constants/charts/chart"
import { useChart } from "@/shared/hooks/components/use-chart"

export function Cursor() {
  const {
    theme: { colors },
  } = useUnistyles()
  const { layout, hasBoundaryGap, activeIndex } = useChart()

  if (activeIndex === null || hasBoundaryGap) {
    return null
  }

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
