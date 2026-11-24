import Animated, {
  type SharedValue,
  useAnimatedProps,
} from "react-native-reanimated"
import { Rect } from "react-native-svg"

const AnimatedRect = Animated.createAnimatedComponent(Rect)

interface BarProps {
  centerX: number
  width: number
  baseline: number
  barHeight: number
  color: string
  isEmphasized: boolean
  mutedOpacity: number
  revealProgress: SharedValue<number>
}

export const Bar = ({
  centerX,
  width,
  baseline,
  barHeight,
  color,
  isEmphasized,
  mutedOpacity,
  revealProgress,
}: BarProps) => {
  const radius = width / 2

  const animatedProps = useAnimatedProps(() => {
    const revealedHeight = barHeight * revealProgress.get()

    return {
      y: baseline - revealedHeight,
      height: revealedHeight,
      rx: Math.min(radius, revealedHeight / 2),
    }
  })

  return (
    <AnimatedRect
      x={centerX - radius}
      width={width}
      fill={color}
      fillOpacity={isEmphasized ? 1 : mutedOpacity}
      animatedProps={animatedProps}
    />
  )
}
