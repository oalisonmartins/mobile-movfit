import { useEffect, useRef } from "react"
import {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from "react-native-reanimated"
import { useUnistyles } from "react-native-unistyles"
import { getSlotIndex } from "@/shared/components/dock/slots"
import {
  EASE_OUT,
  PILL_SETTLE_SPRING,
  PILL_SLIDE_SPRING,
  PILL_STRETCH,
} from "@/shared/constants/dock"
import { useReduceMotion } from "@/shared/hooks/use-reduce-motion"

interface UsePillAnimationInput {
  active: string
  itemWidth: number
}

export function usePillAnimation({ active, itemWidth }: UsePillAnimationInput) {
  const {
    theme: { sizes, spacing },
  } = useUnistyles()
  const reduceMotion = useReduceMotion()

  const previousSlotIndex = useRef(-1)

  const pillInset = spacing[0.5]
  const pillWidth = itemWidth - pillInset * 2

  const pillX = useSharedValue(0)
  const pillScaleWidth = useSharedValue(pillWidth)
  const pillOpacity = useSharedValue(0)

  useEffect(() => {
    const slotIndex = getSlotIndex(active)

    if (slotIndex < 0) {
      pillOpacity.set(withTiming(0, { duration: 150, easing: EASE_OUT }))
      previousSlotIndex.current = slotIndex
      return
    }

    const targetX = sizes.dock.padding + slotIndex * itemWidth + pillInset
    const wasHidden = previousSlotIndex.current < 0

    if (wasHidden || reduceMotion) {
      pillX.set(targetX)
      pillScaleWidth.set(pillWidth)
    } else {
      pillX.set(withSpring(targetX, PILL_SLIDE_SPRING))
      pillScaleWidth.set(
        withSequence(
          withTiming(pillWidth * PILL_STRETCH, {
            duration: 140,
            easing: EASE_OUT,
          }),
          withSpring(pillWidth, PILL_SETTLE_SPRING),
        ),
      )
    }

    pillOpacity.set(withTiming(1, { duration: 150, easing: EASE_OUT }))
    previousSlotIndex.current = slotIndex
  }, [
    active,
    itemWidth,
    pillWidth,
    pillInset,
    sizes.dock.padding,
    reduceMotion,
    pillX,
    pillScaleWidth,
    pillOpacity,
  ])

  return useAnimatedStyle(() => {
    const width = pillScaleWidth.get()

    return {
      width,
      opacity: pillOpacity.get(),
      transform: [
        {
          translateX: pillX.get() - (width - pillWidth) / 2,
        },
      ],
    }
  })
}
