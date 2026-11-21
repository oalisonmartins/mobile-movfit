import { StyleSheet, View } from "react-native"
import { Text } from "@/components/common/Text"
import { fonts, spacing } from "@/constants/theme"

const HEADLINE_FONT_SIZE = 34
const HEADLINE_LINE_HEIGHT = 38
const HEADLINE_LETTER_SPACING = -1

type Props = {
  headline: string
  details: string
}

export const WeeklyHeadline = ({ headline, details }: Props) => {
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
