import type { ReactNode } from "react"
import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/shared/text"
import { fonts, spacing } from "@/constants/theme"

interface SectionProps {
  children: ReactNode
  title: string
  description: string
}

export const Section = ({ children, title, description }: SectionProps) => {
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
