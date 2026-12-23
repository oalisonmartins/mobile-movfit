import type { ReactNode } from "react"
import type { StyleProp, ViewStyle } from "react-native"
import Animated, { useAnimatedStyle } from "react-native-reanimated"
import { INACTIVE_OPACITY } from "@/shared/constants/sortable-list"
import { useSortableItem } from "@/shared/hooks/components/use-sortable-item"
import { useSortableList } from "@/shared/hooks/components/use-sortable-list"

type LiftedStyle = {
  backgroundColor: string
  borderColor: string
}

interface SurfaceProps {
  children: ReactNode
  style: StyleProp<ViewStyle>
  liftedStyle: LiftedStyle
}

export function Surface({ children, style, liftedStyle }: SurfaceProps) {
  const { activeIndex } = useSortableList()
  const { index } = useSortableItem()
  const { backgroundColor, borderColor } = liftedStyle

  const animatedStyle = useAnimatedStyle(() => {
    const active = activeIndex.get()

    if (active === index) {
      return { backgroundColor, borderColor, opacity: 1 }
    }

    return { opacity: active < 0 ? 1 : INACTIVE_OPACITY }
  })

  return (
    <Animated.View style={[style, animatedStyle]}>{children}</Animated.View>
  )
}
