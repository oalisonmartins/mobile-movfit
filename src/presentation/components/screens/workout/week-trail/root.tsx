import type { ReactNode } from "react"
import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  LINE_HEIGHT,
  LINE_INSET,
  NODE_SIZE,
} from "@/presentation/constants/workout/week-trail"

interface RootProps {
  children: ReactNode
  accessibilityLabel?: string
}

export function Root({ children, accessibilityLabel }: RootProps) {
  const {
    theme: { radii, spacing, typography },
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
          },
        ]}
      />

      {children}
    </View>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    container: {
      flexDirection: "row",
      backgroundColor: theme.colors.surface.card,
    },
    line: {
      position: "absolute",
      left: LINE_INSET,
      right: LINE_INSET,
      height: LINE_HEIGHT,
      backgroundColor: theme.colors.workout.trail.line,
    },
  }
})
