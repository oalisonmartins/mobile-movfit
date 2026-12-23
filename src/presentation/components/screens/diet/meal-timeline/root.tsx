import type { ReactNode } from "react"
import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import {
  LINE_INSET,
  LINE_LEFT,
  LINE_WIDTH,
} from "@/presentation/constants/diet/meal-timeline"

interface RootProps {
  children: ReactNode
}

export function Root({ children }: RootProps) {
  return (
    <View style={styles.container}>
      <View style={styles.line} />

      {children}
    </View>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    container: {
      position: "relative",
    },
    line: {
      position: "absolute",
      left: LINE_LEFT,
      top: LINE_INSET,
      bottom: LINE_INSET,
      width: LINE_WIDTH,
      backgroundColor: theme.colors.diet.timeline.line,
    },
  }
})
