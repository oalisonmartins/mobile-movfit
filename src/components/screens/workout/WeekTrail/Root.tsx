import type { ReactNode } from "react"
import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { LINE_HEIGHT, NODE_SIZE } from "./constants"

const DAYS_COUNT = 7
const LINE_INSET = `${100 / (DAYS_COUNT * 2)}%` as const

type Props = {
  accessibilityLabel?: string
  children: ReactNode
}

export const Root = ({ accessibilityLabel, children }: Props) => {
  const {
    theme: { colors, radii, spacing, typography },
  } = useUnistyles()

  return (
    <View
      accessibilityRole="tablist"
      accessibilityLabel={accessibilityLabel}
      style={[
        styles.container,
        {
          paddingTop: spacing[3.5],
          paddingBottom: spacing[2.5],
          paddingHorizontal: spacing[1.5],
          borderRadius: radii["2xl"],
          backgroundColor: colors.surface.card,
        },
      ]}
    >
      <View
        pointerEvents="none"
        style={[
          styles.line,
          {
            top:
              spacing[3.5] +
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
