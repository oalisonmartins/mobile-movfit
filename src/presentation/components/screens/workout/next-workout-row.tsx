import { Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  LETTER_FONT_SIZE,
  LETTER_WIDTH,
} from "@/presentation/constants/workout/next-workout-row"
import { Icon } from "@/shared/components/icon"
import { Text } from "@/shared/components/text"
import { fonts, motion, radii, sizes, spacing } from "@/shared/theme"

interface NextWorkoutRowProps {
  letter: string
  label: string
  name: string
  accessibilityLabel: string
  onPress: () => void
}

export function NextWorkoutRow({
  letter,
  label,
  name,
  accessibilityLabel,
  onPress,
}: NextWorkoutRowProps) {
  const {
    theme: { colors },
  } = useUnistyles()

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      style={({ pressed }) => {
        return [styles.container, pressed && styles.pressed]
      }}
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

const styles = StyleSheet.create(theme => {
  return {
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
  }
})
