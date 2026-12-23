import type { ReactNode } from "react"
import type { LayoutChangeEvent } from "react-native"
import Animated, { useAnimatedStyle, withTiming } from "react-native-reanimated"
import {
  ACTIVE_SCALE,
  SHIFT_DURATION_IN_MS,
} from "@/shared/constants/sortable-list"
import { useSortableList } from "@/shared/hooks/components/use-sortable-list"
import { useReduceMotion } from "@/shared/hooks/use-reduce-motion"
import { SortableItemContext } from "./context"

interface ItemProps {
  children: ReactNode
  index: number
}

export function Item({ children, index }: ItemProps) {
  const reduceMotion = useReduceMotion()
  const { heights, activeIndex, targetIndex, translation } = useSortableList()

  function measure(event: LayoutChangeEvent) {
    const { height } = event.nativeEvent.layout

    heights.modify(current => {
      "worklet"

      current[index] = height

      return current
    })
  }

  const animatedStyle = useAnimatedStyle(() => {
    const active = activeIndex.get()
    const target = targetIndex.get()

    if (active === index) {
      return {
        zIndex: 1,
        transform: [
          { translateY: translation.get() },
          { scale: reduceMotion ? 1 : ACTIVE_SCALE },
        ],
      }
    }

    const activeHeight = heights.get()[active] ?? 0
    const shift =
      active < 0
        ? 0
        : active < index && index <= target
          ? -activeHeight
          : target <= index && index < active
            ? activeHeight
            : 0

    return {
      zIndex: 0,
      transform: [
        {
          translateY:
            active < 0 || reduceMotion
              ? shift
              : withTiming(shift, { duration: SHIFT_DURATION_IN_MS }),
        },
        { scale: 1 },
      ],
    }
  })

  return (
    <SortableItemContext.Provider value={{ index }}>
      <Animated.View onLayout={measure} style={animatedStyle}>
        {children}
      </Animated.View>
    </SortableItemContext.Provider>
  )
}
