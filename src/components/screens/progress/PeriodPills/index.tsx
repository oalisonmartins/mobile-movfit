import { Pressable, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import { fonts, radii, spacing } from "@/constants/theme"

const PILL_HEIGHT = 32

type Props<T extends string> = {
  options: readonly { value: T; label: string }[]
  value: T
  onChange: (value: T) => void
  accessibilityLabel: string
}

export const PeriodPills = <T extends string>({
  options,
  value,
  onChange,
  accessibilityLabel,
}: Props<T>) => {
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
            onPress={() => onChange(option.value)}
            accessibilityRole="radio"
            accessibilityState={{ checked: isSelected }}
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
