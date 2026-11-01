import type { ReactNode } from "react"
import Animated, { FadeIn, FadeOut } from "react-native-reanimated"
import { useTheme } from "@/contexts/theme"
import { useDisclosure } from "./context"

interface ContentProps {
  children: ReactNode
}

export const Content = ({ children }: ContentProps) => {
  const { motion } = useTheme()
  const { isOpen } = useDisclosure()

  if (!isOpen) {
    return null
  }

  return (
    <Animated.View entering={FadeIn.duration(motion.base)} exiting={FadeOut.duration(motion.fast)}>
      {children}
    </Animated.View>
  )
}
