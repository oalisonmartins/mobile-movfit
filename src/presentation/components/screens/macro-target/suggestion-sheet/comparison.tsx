import { ChevronRight } from "lucide-react-native"
import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  CURRENT_FONT_SIZE,
  SUGGESTED_FONT_SIZE,
  SUGGESTED_LETTER_SPACING,
  SUGGESTED_LINE_HEIGHT,
} from "@/constants/macro-target/suggestion-sheet"
import { fonts, sizes, spacing } from "@/constants/theme"
import { Text } from "@/presentation/components/shared/text"
import { MACRO_TARGET_SUGGESTION_COPY } from "@/presentation/copies/screens/macro-target-suggestion"

interface ComparisonProps {
  currentLabel: string
  suggestedLabel: string
}

export const Comparison = ({
  currentLabel,
  suggestedLabel,
}: ComparisonProps) => {
  const {
    theme: { colors },
  } = useUnistyles()

  return (
    <View
      accessible
      accessibilityLabel={MACRO_TARGET_SUGGESTION_COPY.describeComparison(
        currentLabel,
        suggestedLabel,
      )}
      style={styles.container}
    >
      <View style={styles.value}>
        <Text variant="caption" tone="muted">
          {MACRO_TARGET_SUGGESTION_COPY.current}
        </Text>

        <Text tone="muted" style={styles.current}>
          {currentLabel}
        </Text>
      </View>

      <ChevronRight size={sizes.icon.lg} color={colors.palette.line2} />

      <View style={styles.value}>
        <Text variant="caption" tone="muted">
          {MACRO_TARGET_SUGGESTION_COPY.suggested}
        </Text>

        <Text style={styles.suggested}>
          {suggestedLabel}

          <Text variant="bodyLg" tone="secondary" style={styles.unit}>
            {` ${MACRO_TARGET_SUGGESTION_COPY.caloriesUnit}`}
          </Text>
        </Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[3.5],
  },
  value: {
    gap: spacing[0.5],
  },
  current: {
    fontFamily: fonts.extrabold,
    fontSize: CURRENT_FONT_SIZE,
    fontVariant: ["tabular-nums"],
  },
  suggested: {
    fontFamily: fonts.extrabold,
    fontSize: SUGGESTED_FONT_SIZE,
    lineHeight: SUGGESTED_LINE_HEIGHT,
    letterSpacing: SUGGESTED_LETTER_SPACING,
    fontVariant: ["tabular-nums"],
  },
  unit: {
    fontFamily: fonts.semibold,
  },
})
