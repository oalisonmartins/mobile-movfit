import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  LETTER_FONT_SIZE,
  TILE_SIZE,
  TITLE_FONT_SIZE,
  TITLE_LETTER_SPACING,
  TITLE_LINE_HEIGHT,
} from "@/presentation/constants/workout-day/day-title"
import { Text } from "@/shared/components/text"
import { fonts, radii, spacing } from "@/shared/theme"

interface DayTitleProps {
  letter: string
  title: string
  meta: string
}

export function DayTitle({ letter, title, meta }: DayTitleProps) {
  const {
    theme: { colors },
  } = useUnistyles()

  return (
    <View style={styles.container}>
      <View
        style={styles.tile}
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
      >
        <Text style={styles.letter} color={colors.area.workout.accent}>
          {letter}
        </Text>
      </View>

      <View style={styles.texts}>
        <Text style={styles.title} accessibilityRole="header">
          {title}
        </Text>

        <Text variant="sm" tone="muted">
          {meta}
        </Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    container: {
      flexDirection: "row",
      alignItems: "center",
      gap: spacing[3.5],
    },
    tile: {
      width: TILE_SIZE,
      height: TILE_SIZE,
      borderRadius: radii.tile,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: theme.colors.area.workout.soft,
    },
    letter: {
      fontFamily: fonts.extrabold,
      fontSize: LETTER_FONT_SIZE,
      lineHeight: LETTER_FONT_SIZE + spacing[1],
    },
    texts: {
      flex: 1,
      gap: spacing[0.5],
    },
    title: {
      fontFamily: fonts.extrabold,
      fontSize: TITLE_FONT_SIZE,
      lineHeight: TITLE_LINE_HEIGHT,
      letterSpacing: TITLE_LETTER_SPACING,
    },
  }
})
