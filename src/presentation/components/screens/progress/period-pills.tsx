import { Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  PILL_HEIGHT,
  PILL_VERTICAL_HIT_SLOP,
} from "@/presentation/constants/progress/period-pills"
import { Text } from "@/shared/components/text"
import { fonts, radii, spacing } from "@/shared/theme"

interface PeriodPillsProps<T extends string> {
  options: readonly { value: T; label: string }[]
  value: T
  accessibilityLabel: string
  onChange: (value: T) => void
}

export function PeriodPills<T extends string>({
  options,
  value,
  accessibilityLabel,
  onChange,
}: PeriodPillsProps<T>) {
  const {
    theme: { colors },
  } = useUnistyles()
  const area = colors.area.progress

  return (
    <View
      accessibilityRole="radiogroup"
      accessibilityLabel={accessibilityLabel}
      style={styles.container}
    >
      {options.map(option => {
        const isSelected = option.value === value

        return (
          <Pressable
            key={option.value}
            onPress={() => {
              onChange(option.value)
            }}
            accessibilityRole="radio"
            accessibilityState={{ checked: isSelected }}
            hitSlop={{
              top: PILL_VERTICAL_HIT_SLOP,
              bottom: PILL_VERTICAL_HIT_SLOP,
            }}
            style={[styles.pill, isSelected && { backgroundColor: area.soft }]}
          >
            <Text
              variant="sm"
              color={isSelected ? area.ink : colors.text.muted}
              style={styles.label}
            >
              {option.label}
            </Text>
          </Pressable>
        )
      })}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    gap: spacing[0.5],
  },
  pill: {
    height: PILL_HEIGHT,
    paddingHorizontal: spacing[3],
    borderRadius: radii.full,
    justifyContent: "center",
  },
  label: {
    fontFamily: fonts.bold,
  },
})
