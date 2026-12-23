import { Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  DAY_HEIGHT,
  DAY_OF_MONTH_FONT_SIZE,
  DAY_RADIUS,
  DAY_WIDTH,
  LOGGED_DOT_SIZE,
  SELECTED_BORDER_WIDTH,
  WEEK_DAY_FONT_SIZE,
} from "@/presentation/constants/diet/day-picker"
import { Text } from "@/shared/components/text"
import { fonts, motion, radii, spacing } from "@/shared/theme"

interface DayProps {
  weekDay: string
  dayOfMonth: string
  accessibilityLabel: string
  isSelected: boolean
  isLogged: boolean
  onPress: () => void
}

export function Day({
  weekDay,
  dayOfMonth,
  accessibilityLabel,
  isSelected,
  isLogged,
  onPress,
}: DayProps) {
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
      style={({ pressed }) => {
        return [
          styles.container,
          isSelected && {
            backgroundColor: dayColors.selectedBackground,
            borderWidth: SELECTED_BORDER_WIDTH,
            borderColor: dayColors.selectedBorder,
          },
          pressed && styles.pressed,
        ]
      }}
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
