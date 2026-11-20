import Animated, {
  type SharedValue,
  useAnimatedProps,
} from "react-native-reanimated"
import { Circle } from "react-native-svg"
import { CENTER } from "./constants"
import type { Point } from "./types"

const AnimatedCircle = Animated.createAnimatedComponent(Circle)

type Props = {
  target: Point
  progress: SharedValue<number>
  radius: number
  fill: string
  stroke: string
  strokeWidth: number
}

export const Vertex = ({
  target,
  progress,
  radius,
  fill,
  stroke,
  strokeWidth,
}: Props) => {
  const animatedProps = useAnimatedProps(() => ({
    cx: CENTER.x + (target.x - CENTER.x) * progress.get(),
    cy: CENTER.y + (target.y - CENTER.y) * progress.get(),
  }))

  return (
    <AnimatedCircle
      r={radius}
      fill={fill}
      stroke={stroke}
      strokeWidth={strokeWidth}
      animatedProps={animatedProps}
    />
  )
}
