import Animated, { useAnimatedProps } from "react-native-reanimated"
import { Circle, G } from "react-native-svg"
import { useUnistyles } from "react-native-unistyles"
import {
  DOT_RADIUS,
  HALO_OPACITY,
  HALO_RADIUS,
  RING_WIDTH,
} from "@/shared/constants/charts/chart"
import { useChart } from "@/shared/hooks/components/use-chart"

const AnimatedG = Animated.createAnimatedComponent(G)

interface MarkerProps {
  values: (number | null)[]
  color: string
}

function findLastDefinedIndex(values: (number | null)[]) {
  return values.findLastIndex(value => {
    return value !== null
  })
}

export function Marker({ values, color }: MarkerProps) {
  const {
    theme: { colors },
  } = useUnistyles()
  const { layout, activeIndex, revealProgress } = useChart()

  const animatedProps = useAnimatedProps(() => {
    return {
      opacity: revealProgress.get(),
    }
  })

  const markedIndex =
    activeIndex !== null && values[activeIndex] !== null
      ? activeIndex
      : findLastDefinedIndex(values)
  const markedValue = values[markedIndex]

  if (markedValue === null || markedValue === undefined) {
    return null
  }

  const centerX = layout.getX(markedIndex)
  const centerY = layout.getY(markedValue)

  return (
    <AnimatedG animatedProps={animatedProps}>
      <Circle
        cx={centerX}
        cy={centerY}
        r={HALO_RADIUS}
        fill={color}
        fillOpacity={HALO_OPACITY}
      />

      <Circle
        cx={centerX}
        cy={centerY}
        r={DOT_RADIUS}
        fill={color}
        stroke={colors.chart.point.ring}
        strokeWidth={RING_WIDTH}
      />
    </AnimatedG>
  )
}
