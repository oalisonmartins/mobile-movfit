import type { ReactNode } from "react"
import type { StyleProp, ViewStyle } from "react-native"
import Animated, { useAnimatedStyle } from "react-native-reanimated"
import { useSortableItem, useSortableList } from "./context"

const INACTIVE_OPACITY = 0.8

type LiftedStyle = {
  backgroundColor: string
  borderColor: string
}

type Props = {
  style: StyleProp<ViewStyle>
  liftedStyle: LiftedStyle
  children: ReactNode
}

export const Surface = ({ style, liftedStyle, children }: Props) => {
  const { activeIndex } = useSortableList()
  const { index } = useSortableItem()
  const { backgroundColor, borderColor } = liftedStyle

  const animatedStyle = useAnimatedStyle(() => {
    const active = activeIndex.get()

    if (active === index) return { backgroundColor, borderColor, opacity: 1 }

    return { opacity: active < 0 ? 1 : INACTIVE_OPACITY }
  })

  return (
    <Animated.View style={[style, animatedStyle]}>{children}</Animated.View>
  )
}
