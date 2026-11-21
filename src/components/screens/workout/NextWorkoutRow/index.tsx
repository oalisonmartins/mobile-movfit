import { Pressable, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Icon } from "@/components/common/Icon"
import { Text } from "@/components/common/Text"
import { fonts, motion, radii, sizes, spacing } from "@/constants/theme"

const LETTER_FONT_SIZE = 26
const LETTER_WIDTH = 26

type Props = {
  letter: string
  label: string
  name: string
  accessibilityLabel: string
  onPress: () => void
}

export const NextWorkoutRow = ({
  letter,
  label,
  name,
  accessibilityLabel,
  onPress,
}: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      style={({ pressed }) => [
        styles.container,
        { backgroundColor: colors.surface.card },
        pressed && styles.pressed,
      ]}
    >
      <Text style={styles.letter} color={colors.area.workout.accent}>
        {letter}
      </Text>
      <View style={styles.texts}>
        <Text variant="caption" tone="muted">
          {label}
        </Text>
        <Text variant="bodyStrong" numberOfLines={1}>
          {name}
        </Text>
      </View>
      <Icon
        name="chevronRight"
        size={sizes.icon.md}
        color={colors.text.muted}
      />
    </Pressable>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[3.5],
    paddingVertical: spacing[3.5],
    paddingHorizontal: spacing[4],
    borderRadius: radii["2xl"],
  },
  pressed: {
    opacity: motion.pressedOpacity,
  },
  letter: {
    width: LETTER_WIDTH,
    textAlign: "center",
    fontFamily: fonts.extrabold,
    fontSize: LETTER_FONT_SIZE,
    lineHeight: LETTER_FONT_SIZE + spacing[1],
  },
  texts: {
    flex: 1,
  },
})
