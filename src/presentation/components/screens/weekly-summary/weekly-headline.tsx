import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import {
  HEADLINE_FONT_SIZE,
  HEADLINE_LETTER_SPACING,
  HEADLINE_LINE_HEIGHT,
} from "@/presentation/constants/weekly-summary/weekly-headline"
import { Text } from "@/shared/components/text"
import { fonts, spacing } from "@/shared/theme"

interface WeeklyHeadlineProps {
  headline: string
  details: string
}

export function WeeklyHeadline({ headline, details }: WeeklyHeadlineProps) {
  return (
    <View style={styles.container}>
      <Text accessibilityRole="header" style={styles.headline}>
        {headline}
      </Text>

      <Text variant="body" tone="secondary">
        {details}
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    gap: spacing[1.5],
  },
  headline: {
    fontFamily: fonts.extrabold,
    fontSize: HEADLINE_FONT_SIZE,
    lineHeight: HEADLINE_LINE_HEIGHT,
    letterSpacing: HEADLINE_LETTER_SPACING,
  },
})
