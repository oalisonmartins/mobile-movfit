import { Pressable } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  PILL_FONT_SIZE,
  PILL_HEIGHT,
} from "@/presentation/constants/workout/session/rest-pill"
import { Text } from "@/shared/components/text"
import { fonts, motion, radii, spacing } from "@/shared/theme"

interface RestPillProps {
  label: string
  accessibilityLabel?: string
  isFilled?: boolean
  onPress: () => void
}

export function RestPill({
  label,
  accessibilityLabel,
  isFilled = false,
  onPress,
}: RestPillProps) {
  const {
    theme: { colors },
  } = useUnistyles()
  const restPanel = colors.workout.run.restPanel

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      style={({ pressed }) => {
        return [
          styles.pill,
          isFilled
            ? { backgroundColor: restPanel.primaryBackground }
            : {
                borderWidth: 1,
                borderColor: restPanel.ghostBorder,
                backgroundColor: restPanel.ghostBackground,
              },
          isFilled && styles.filled,
          pressed && styles.pressed,
        ]
      }}
    >
      <Text
        color={isFilled ? restPanel.primaryText : restPanel.title}
        style={[styles.label, isFilled && styles.filledLabel]}
      >
        {label}
      </Text>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  pill: {
    height: PILL_HEIGHT,
    paddingHorizontal: spacing[3],
    borderRadius: radii.full,
    alignItems: "center",
    justifyContent: "center",
  },
  filled: {
    flex: 1,
  },
  label: {
    fontFamily: fonts.bold,
    fontSize: PILL_FONT_SIZE,
  },
  filledLabel: {
    fontFamily: fonts.extrabold,
  },
  pressed: {
    opacity: motion.pressedOpacity,
  },
})
