import { curveMonotoneX, line } from "d3-shape"
import Animated, { useAnimatedProps } from "react-native-reanimated"
import { Path } from "react-native-svg"
import { CURVE_LENGTH_SLACK } from "@/shared/constants/charts/chart"
import { getPolylineLength } from "@/shared/helpers/charts/get-polyline-length"
import { toPlotPoints } from "@/shared/helpers/charts/to-plot-points"
import { useChart } from "@/shared/hooks/components/use-chart"

const AnimatedPath = Animated.createAnimatedComponent(Path)

const buildLinePath = line().curve(curveMonotoneX)

interface LineProps {
  values: (number | null)[]
  color: string
  strokeWidth?: number
}

export function Line({ values, color, strokeWidth = 2.5 }: LineProps) {
  const { layout, revealProgress } = useChart()

  const points = toPlotPoints(values, layout)
  const dashLength =
    getPolylineLength(points) * CURVE_LENGTH_SLACK + strokeWidth

  const animatedProps = useAnimatedProps(() => {
    return {
      strokeDashoffset: dashLength * (1 - revealProgress.get()),
    }
  })

  return (
    <AnimatedPath
      d={buildLinePath(points) ?? ""}
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray={`${dashLength} ${dashLength}`}
      animatedProps={animatedProps}
    />
  )
}
