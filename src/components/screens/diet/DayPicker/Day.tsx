import { Pressable, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"

const TODAY_DOT_SIZE = 5

type Props = {
  weekDay: string
  dayOfMonth: string
  accessibilityLabel: string
  isSelected: boolean
  isToday: boolean
  onPress: () => void
}

export const Day = ({
  weekDay,
  dayOfMonth,
  accessibilityLabel,
  isSelected,
  isToday,
  onPress,
}: Props) => {
  const {
    theme: { colors, radii, sizes, spacing },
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
        {
          gap: spacing[0.5],
          minHeight: sizes.minTouch + spacing[5],
          borderRadius: radii.tile,
          borderWidth: 1,
          borderColor: isSelected
            ? dayColors.selectedBackground
            : dayColors.border,
          backgroundColor: isSelected
            ? dayColors.selectedBackground
            : dayColors.background,
          opacity: pressed ? 0.8 : 1,
        },
      ]}
    >
      <Text
        variant="micro"
        color={isSelected ? dayColors.selectedMuted : dayColors.muted}
      >
        {weekDay}
      </Text>
      <Text variant="panelTitle" color={textColor}>
        {dayOfMonth}
      </Text>
      <View
        style={{
          width: TODAY_DOT_SIZE,
          height: TODAY_DOT_SIZE,
          borderRadius: radii.full,
          backgroundColor: isToday
            ? isSelected
              ? dayColors.selectedText
              : dayColors.todayDot
            : "transparent",
        }}
      />
    </Pressable>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
})
