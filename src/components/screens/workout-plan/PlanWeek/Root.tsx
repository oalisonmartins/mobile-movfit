import type { ReactNode } from "react"
import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import { radii, spacing } from "@/constants/theme"

type Props = {
  title: string
  countLabel: string
  isCountHighlighted: boolean
  children: ReactNode
}

export const Root = ({
  title,
  countLabel,
  isCountHighlighted,
  children,
}: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()

  return (
    <View style={[styles.card, { backgroundColor: colors.surface.card }]}>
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

const styles = StyleSheet.create({
  card: {
    borderRadius: radii["2xl"],
    paddingTop: spacing[3],
    paddingBottom: spacing[1.5],
    paddingHorizontal: spacing[3.5],
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
    paddingBottom: spacing[1],
  },
})
