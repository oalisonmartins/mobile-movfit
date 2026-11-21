import { Pressable, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import { fonts, motion, radii, spacing } from "@/constants/theme"

const DAY_WIDTH = 44
const DAY_HEIGHT = 62
const DAY_RADIUS = 16
const SELECTED_BORDER_WIDTH = 1.5
const LOGGED_DOT_SIZE = 5
const WEEK_DAY_FONT_SIZE = 11
const DAY_OF_MONTH_FONT_SIZE = 15

type Props = {
  weekDay: string
  dayOfMonth: string
  accessibilityLabel: string
  isSelected: boolean
  isLogged: boolean
  onPress: () => void
}

export const Day = ({
  weekDay,
  dayOfMonth,
  accessibilityLabel,
  isSelected,
  isLogged,
  onPress,
}: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const dayColors = colors.diet.day
  const textColor = isSelected ? dayColors.selectedText : dayColors.text

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="tab"
      accessibilityState={{ selected: isSelected }}
      accessibilityLabel={accessibilityLabel}
      style={({ pressed }) => [
        styles.container,
        isSelected && {
          backgroundColor: dayColors.selectedBackground,
          borderWidth: SELECTED_BORDER_WIDTH,
          borderColor: dayColors.selectedBorder,
        },
        pressed && styles.pressed,
      ]}
    >
      <Text style={styles.weekDay} color={textColor}>
        {weekDay}
      </Text>
      <Text style={styles.dayOfMonth} color={textColor}>
        {dayOfMonth}
      </Text>
      <View
        style={[
          styles.dot,
          isLogged && { backgroundColor: dayColors.loggedDot },
        ]}
      />
    </Pressable>
  )
}

const styles = StyleSheet.create({
  container: {
    width: DAY_WIDTH,
    height: DAY_HEIGHT,
    borderRadius: DAY_RADIUS,
    alignItems: "center",
    justifyContent: "center",
    gap: 1,
  },
  pressed: {
    opacity: motion.pressedOpacity,
  },
  weekDay: {
    fontFamily: fonts.bold,
    fontSize: WEEK_DAY_FONT_SIZE,
    opacity: 0.8,
  },
  dayOfMonth: {
    fontFamily: fonts.extrabold,
    fontSize: DAY_OF_MONTH_FONT_SIZE,
  },
  dot: {
    width: LOGGED_DOT_SIZE,
    height: LOGGED_DOT_SIZE,
    borderRadius: radii.full,
    marginTop: spacing[0.5] + 1,
  },
})
