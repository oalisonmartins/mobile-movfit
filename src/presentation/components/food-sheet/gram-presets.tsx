import { Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { Text } from "@/shared/components/text"
import { radii, sizes } from "@/shared/theme"

interface GramPresetsProps {
  value: number
  presets: readonly number[]
  unit: string
  onChange: (amount: number) => void
}

export function GramPresets({
  value,
  presets,
  unit,
  onChange,
}: GramPresetsProps) {
  const {
    theme: { colors, spacing, motion },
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
            onPress={() => {
              onChange(amount)
            }}
            accessibilityRole="radio"
            accessibilityState={{ selected: isSelected }}
            accessibilityLabel={`${amount} ${unit}`}
            style={({ pressed }) => {
              return [
                styles.chip,
                {
                  borderColor: isSelected ? chip.selectedBorder : chip.border,
                  backgroundColor: isSelected
                    ? chip.selectedBackground
                    : "transparent",
                  opacity: pressed ? motion.pressedOpacity : 1,
                },
              ]
            }}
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
    height: sizes.button.sm,
    borderRadius: radii.full,
  },
})
