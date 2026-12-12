import { Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { fonts, motion, radii, sizes, spacing } from "@/constants/theme"
import {
  LETTER_FONT_SIZE,
  LETTER_WIDTH,
} from "@/constants/workout/next-workout-row"
import { Icon } from "@/presentation/components/shared/icon"
import { Text } from "@/presentation/components/shared/text"

interface NextWorkoutRowProps {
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
}: NextWorkoutRowProps) => {
  const {
    theme: { colors },
  } = useUnistyles()

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      style={({ pressed }) => [styles.container, pressed && styles.pressed]}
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

const styles = StyleSheet.create(theme => ({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[3.5],
    paddingVertical: spacing[3.5],
    paddingHorizontal: spacing[4],
    borderRadius: radii["2xl"],
    backgroundColor: theme.colors.surface.card,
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
}))
