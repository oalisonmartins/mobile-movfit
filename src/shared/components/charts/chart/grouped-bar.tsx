import Animated, {
  type SharedValue,
  useAnimatedProps,
} from "react-native-reanimated"
import { Rect } from "react-native-svg"
import { MINIMUM_BAR_LENGTH } from "@/shared/constants/charts/chart"

const AnimatedRect = Animated.createAnimatedComponent(Rect)

interface GroupedBarProps {
  left: number
  width: number
  baseline: number
  valueY: number
  color: string
  isEmphasized: boolean
  mutedOpacity: number
  revealProgress: SharedValue<number>
}

export function GroupedBar({
  left,
  width,
  baseline,
  valueY,
  color,
  isEmphasized,
  mutedOpacity,
  revealProgress,
}: GroupedBarProps) {
  const radius = width / 2
  const signedLength = valueY - baseline

  const animatedProps = useAnimatedProps(() => {
    const revealedLength = signedLength * revealProgress.get()
    const height = Math.max(Math.abs(revealedLength), MINIMUM_BAR_LENGTH)
    const y =
      revealedLength < 0
        ? baseline - height
        : revealedLength > 0
          ? baseline
          : baseline - height / 2

    return { y, height, rx: Math.min(radius, height / 2) }
  })

  return (
    <AnimatedRect
      x={left}
      width={width}
      fill={color}
      fillOpacity={isEmphasized ? 1 : mutedOpacity}
      animatedProps={animatedProps}
    />
  )
}
