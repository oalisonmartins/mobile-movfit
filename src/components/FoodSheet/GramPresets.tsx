import { Pressable, StyleSheet, View } from "react-native"
import { useTheme } from "@/contexts/theme"
import { Text } from "../Text"

const GRAM_PRESETS = [50, 100, 150, 200]

interface GramPresetsProps {
  value: number
  onChange: (grams: number) => void
}

export const GramPresets = ({ value, onChange }: GramPresetsProps) => {
  const { colors, radii, sizes, spacing, motion } = useTheme()
  const chip = colors.chip.toggle

  return (
    <View accessibilityRole="radiogroup" style={[styles.container, { gap: spacing[1.5] }]}>
      {GRAM_PRESETS.map(grams => {
        const isSelected = grams === value

        return (
          <Pressable
            key={grams}
            onPress={() => onChange(grams)}
            accessibilityRole="radio"
            accessibilityState={{ selected: isSelected }}
            accessibilityLabel={`${grams} gramas`}
            style={({ pressed }) => [
              styles.chip,
              {
                height: sizes.button.sm,
                borderRadius: radii.full,
                borderColor: isSelected ? chip.selectedBorder : chip.border,
                backgroundColor: isSelected ? chip.selectedBackground : "transparent",
                opacity: pressed ? motion.pressedOpacity : 1,
              },
            ]}
          >
            <Text variant="label" color={isSelected ? chip.selectedText : colors.text.secondary}>
              {grams} g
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
