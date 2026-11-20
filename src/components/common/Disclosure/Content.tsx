import type { ReactNode } from "react"
import Animated, { FadeIn, FadeOut } from "react-native-reanimated"
import { useUnistyles } from "react-native-unistyles"
import { useDisclosure } from "./context"

type Props = {
  children: ReactNode
}

export const Content = ({ children }: Props) => {
  const {
    theme: { motion },
  } = useUnistyles()
  const { isOpen } = useDisclosure()

  if (!isOpen) {
    return null
  }

  return (
    <Animated.View
      entering={FadeIn.duration(motion.base)}
      exiting={FadeOut.duration(motion.fast)}
    >
      {children}
    </Animated.View>
  )
}
