import { useEffect } from "react"
import { Easing, useSharedValue, withTiming } from "react-native-reanimated"
import { useUnistyles } from "react-native-unistyles"
import { useReduceMotion } from "@/presentation/hooks/use-reduce-motion"

const EASE_OUT = Easing.bezier(0.23, 1, 0.32, 1)

export const useChartReveal = (signature: string) => {
  const {
    theme: { motion },
  } = useUnistyles()
  const reduceMotion = useReduceMotion()

  const progress = useSharedValue(reduceMotion ? 1 : 0)

  useEffect(() => {
    if (reduceMotion || signature.length === 0) {
      progress.set(1)
      return
    }

    progress.set(0)
    progress.set(withTiming(1, { duration: motion.chart, easing: EASE_OUT }))
  }, [signature, reduceMotion, motion.chart, progress])

  return progress
}
