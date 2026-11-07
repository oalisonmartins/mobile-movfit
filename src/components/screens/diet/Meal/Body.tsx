import type { ReactNode } from "react"
import Animated, { FadeIn, FadeOut } from "react-native-reanimated"
import { useUnistyles } from "react-native-unistyles"
import { useMeal } from "./context"

type Props = {
  children: ReactNode
}

export const Body = ({ children }: Props) => {
  const {
    theme: { motion, sizes },
  } = useUnistyles()
  const { isCollapsed } = useMeal()

  if (isCollapsed) return null

  return (
    <Animated.View
      entering={FadeIn.duration(motion.base)}
      exiting={FadeOut.duration(motion.fast)}
      style={{ gap: sizes.panel.gap }}
    >
      {children}
    </Animated.View>
  )
}
