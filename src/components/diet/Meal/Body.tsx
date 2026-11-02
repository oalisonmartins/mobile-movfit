import type { ReactNode } from "react"
import Animated, { FadeIn, FadeOut } from "react-native-reanimated"
import { useTheme } from "@/contexts/theme"
import { useMeal } from "./context"

interface BodyProps {
  children: ReactNode
}

export const Body = ({ children }: BodyProps) => {
  const { motion, sizes } = useTheme()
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
