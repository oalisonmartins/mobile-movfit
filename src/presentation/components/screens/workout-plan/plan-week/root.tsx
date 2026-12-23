import type { ReactNode } from "react"
import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { Text } from "@/shared/components/text"
import { radii, spacing } from "@/shared/theme"

interface RootProps {
  children: ReactNode
  title: string
  countLabel: string
  isCountHighlighted: boolean
}

export function Root({
  children,
  title,
  countLabel,
  isCountHighlighted,
}: RootProps) {
  const {
    theme: { colors },
  } = useUnistyles()

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text variant="bodyStrong" accessibilityRole="header">
          {title}
        </Text>

        <Text
          variant="label"
          color={
            isCountHighlighted ? colors.area.workout.accent : colors.text.muted
          }
        >
          {countLabel}
        </Text>
      </View>

      {children}
    </View>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    card: {
      borderRadius: radii["2xl"],
      paddingTop: spacing[3],
      paddingBottom: spacing[1.5],
      paddingHorizontal: spacing[3.5],
      backgroundColor: theme.colors.surface.card,
    },
    header: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "baseline",
      paddingBottom: spacing[1],
    },
  }
})
