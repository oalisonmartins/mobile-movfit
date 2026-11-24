import type { ReactNode } from "react"
import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import { fonts, spacing } from "@/constants/theme"

type Props = {
  title: string
  description: string
  children: ReactNode
}

export const Section = ({ title, description, children }: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()

  return (
    <View style={styles.section}>
      <Text
        variant="sm"
        color={colors.workout.guide.step}
        accessibilityRole="header"
        style={styles.title}
      >
        {title}
      </Text>
      <Text variant="sm" tone="secondary">
        {description}
      </Text>
      {children}
    </View>
  )
}

const styles = StyleSheet.create({
  section: {
    gap: spacing[1.5],
  },
  title: {
    fontFamily: fonts.extrabold,
  },
})
