import { useEffect, useState } from "react"
import { BackHandler } from "react-native"
import {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated"
import { useUnistyles } from "react-native-unistyles"
import { scheduleOnRN } from "react-native-worklets"
import { useReduceMotion } from "@/hooks/use-reduce-motion"

const OPEN_SPRING = { duration: 420, dampingRatio: 0.78 }

const EASE_OUT = Easing.bezier(0.23, 1, 0.32, 1)

const CLOSED_SCALE = 0.4

const CLOSED_OFFSET = 24

const SCRIM_OPACITY = 0.45

// Mantém a coluna montada até a animação de saída terminar e fecha com o botão voltar do Android.
export const useSheetTransition = (visible: boolean, onClose: () => void) => {
  const {
    theme: { motion },
  } = useUnistyles()
  const reduceMotion = useReduceMotion()
  const [mounted, setMounted] = useState(visible)
  const progress = useSharedValue(0)

  useEffect(() => {
    if (visible) {
      setMounted(true)
      progress.set(
        reduceMotion
          ? withTiming(1, { duration: 0 })
          : withSpring(1, OPEN_SPRING),
      )
      return
    }

    progress.set(
      withTiming(
        0,
        { duration: reduceMotion ? 0 : motion.base, easing: EASE_OUT },
        finished => {
          if (finished) {
            scheduleOnRN(setMounted, false)
          }
        },
      ),
    )
  }, [visible, reduceMotion, motion.base, progress])

  useEffect(() => {
    if (!visible) {
      return
    }

    const subscription = BackHandler.addEventListener(
      "hardwareBackPress",
      () => {
        onClose()
        return true
      },
    )

    return () => {
      subscription.remove()
    }
  }, [visible, onClose])

  const scrimStyle = useAnimatedStyle(() => ({
    opacity: Math.min(progress.get(), 1) * SCRIM_OPACITY,
  }))

  const sheetStyle = useAnimatedStyle(() => {
    const currentProgress = progress.get()

    if (reduceMotion) {
      return {
        opacity: Math.min(currentProgress, 1),
        transform: [{ translateY: 0 }, { scale: 1 }],
      }
    }

    return {
      opacity: Math.min(currentProgress * 2, 1),
      transform: [
        { translateY: (1 - currentProgress) * CLOSED_OFFSET },
        { scale: CLOSED_SCALE + (1 - CLOSED_SCALE) * currentProgress },
      ],
    }
  })

  return { mounted, progress, scrimStyle, sheetStyle }
}
