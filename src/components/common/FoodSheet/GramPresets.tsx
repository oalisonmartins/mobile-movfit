import { Pressable, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"

type Props = {
  value: number
  presets: readonly number[]
  unit: string
  onChange: (amount: number) => void
}

export const GramPresets = ({ value, presets, unit, onChange }: Props) => {
  const {
    theme: { colors, radii, sizes, spacing, motion },
  } = useUnistyles()
  const chip = colors.chip.toggle

  return (
    <View
      accessibilityRole="radiogroup"
      style={[styles.container, { gap: spacing[1.5] }]}
    >
      {presets.map(amount => {
        const isSelected = amount === value

        return (
          <Pressable
            key={amount}
            onPress={() => onChange(amount)}
            accessibilityRole="radio"
            accessibilityState={{ selected: isSelected }}
            accessibilityLabel={`${amount} ${unit}`}
            style={({ pressed }) => [
              styles.chip,
              {
                height: sizes.button.sm,
                borderRadius: radii.full,
                borderColor: isSelected ? chip.selectedBorder : chip.border,
                backgroundColor: isSelected
                  ? chip.selectedBackground
                  : "transparent",
                opacity: pressed ? motion.pressedOpacity : 1,
              },
            ]}
          >
            <Text
              variant="label"
              color={isSelected ? chip.selectedText : colors.text.secondary}
            >
              {amount} {unit}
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
  },
  chip: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
  },
})
