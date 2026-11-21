import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import { fonts, radii, spacing } from "@/constants/theme"

const TILE_SIZE = 56
const LETTER_FONT_SIZE = 28
const TITLE_FONT_SIZE = 24
const TITLE_LINE_HEIGHT = 28
const TITLE_LETTER_SPACING = -0.4

type Props = {
  letter: string
  title: string
  meta: string
}

export const DayTitle = ({ letter, title, meta }: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()

  return (
    <View style={styles.container}>
      <View
        style={[styles.tile, { backgroundColor: colors.area.workout.soft }]}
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

const styles = StyleSheet.create({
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
})
