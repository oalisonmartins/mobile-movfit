import { Pressable, StyleSheet } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import { fonts, motion, radii, spacing } from "@/constants/theme"

const PILL_HEIGHT = 36
const PILL_FONT_SIZE = 13

type Props = {
  label: string
  accessibilityLabel?: string
  isFilled?: boolean
  onPress: () => void
}

export const RestPill = ({
  label,
  accessibilityLabel,
  isFilled = false,
  onPress,
}: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const restPanel = colors.workout.run.restPanel

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      style={({ pressed }) => [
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
      ]}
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
