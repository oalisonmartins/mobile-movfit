import { area, curveMonotoneX } from "d3-shape"
import { useId } from "react"
import Animated, { useAnimatedProps } from "react-native-reanimated"
import { Defs, LinearGradient, Path, Stop } from "react-native-svg"
import { toPlotPoints } from "@/shared/helpers/charts/to-plot-points"
import { useChart } from "@/shared/hooks/components/use-chart"

const AnimatedPath = Animated.createAnimatedComponent(Path)

interface AreaProps {
  values: (number | null)[]
  color: string
  fromOpacity: number
  toOpacity: number
}

export function Area({ values, color, fromOpacity, toOpacity }: AreaProps) {
  const { layout, revealProgress } = useChart()
  const gradientId = `area-gradient-${useId().replace(/[^a-zA-Z0-9]/g, "")}`

  const buildAreaPath = area().curve(curveMonotoneX).y0(layout.bounds.bottom)

  const animatedProps = useAnimatedProps(() => {
    return {
      fillOpacity: revealProgress.get(),
    }
  })

  return (
    <>
      <Defs>
        <LinearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={color} stopOpacity={fromOpacity} />

          <Stop offset="1" stopColor={color} stopOpacity={toOpacity} />
        </LinearGradient>
      </Defs>

      <AnimatedPath
        d={buildAreaPath(toPlotPoints(values, layout)) ?? ""}
        fill={`url(#${gradientId})`}
        animatedProps={animatedProps}
      />
    </>
  )
}
