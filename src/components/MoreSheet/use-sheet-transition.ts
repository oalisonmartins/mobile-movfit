import { useEffect, useState } from "react"
import { BackHandler, type LayoutChangeEvent } from "react-native"
import { Easing, useAnimatedStyle, useSharedValue, withTiming } from "react-native-reanimated"
import { scheduleOnRN } from "react-native-worklets"
import { useTheme } from "@/contexts/theme"

const EASE_SHEET = Easing.bezier(0.32, 0.72, 0, 1)

const EASE_OUT = Easing.bezier(0.23, 1, 0.32, 1)

// Mantém o sheet montado até a animação de saída terminar e fecha com o botão voltar do Android.
export const useSheetTransition = (visible: boolean, onClose: () => void) => {
  const { motion, reduceMotion } = useTheme()
  const [mounted, setMounted] = useState(visible)
  const progress = useSharedValue(0)
  const sheetHeight = useSharedValue(0)

  useEffect(() => {
    if (visible) {
      setMounted(true)
      progress.set(withTiming(1, { duration: reduceMotion ? 0 : motion.sheet, easing: EASE_SHEET }))
      return
    }

    progress.set(
      withTiming(0, { duration: reduceMotion ? 0 : motion.slow, easing: EASE_OUT }, finished => {
        if (finished) {
          scheduleOnRN(setMounted, false)
        }
      }),
    )
  }, [visible, reduceMotion, motion.sheet, motion.slow, progress])

  useEffect(() => {
    if (!visible) {
      return
    }

    const subscription = BackHandler.addEventListener("hardwareBackPress", () => {
      onClose()
      return true
    })

    return () => {
      subscription.remove()
    }
  }, [visible, onClose])

  const scrimStyle = useAnimatedStyle(() => ({
    opacity: progress.get(),
  }))

  const sheetStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: (1 - progress.get()) * sheetHeight.get() }],
  }))

  const onSheetLayout = (event: LayoutChangeEvent) => {
    sheetHeight.set(event.nativeEvent.layout.height)
  }

  return { mounted, scrimStyle, sheetStyle, onSheetLayout }
}
