import type { ReactNode } from "react"
import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { LINE_HEIGHT, NODE_SIZE } from "./constants"

const DAYS_COUNT = 7
const LINE_INSET = `${100 / (DAYS_COUNT * 2)}%` as const

type Props = {
  children: ReactNode
}

export const Root = ({ children }: Props) => {
  const {
    theme: { colors, spacing, typography },
  } = useUnistyles()

  return (
    <View accessibilityRole="tablist" style={styles.container}>
      <View
        pointerEvents="none"
        style={[
          styles.line,
          {
            top:
              typography.micro.lineHeight +
              spacing[2] +
              NODE_SIZE / 2 -
              LINE_HEIGHT / 2,
            backgroundColor: colors.workout.trail.line,
          },
        ]}
      />
      {children}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
  },
  line: {
    position: "absolute",
    left: LINE_INSET,
    right: LINE_INSET,
    height: LINE_HEIGHT,
  },
})
