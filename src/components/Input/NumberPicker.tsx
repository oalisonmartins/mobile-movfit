import { Pressable, StyleSheet, View } from "react-native"
import { fontSize, radii, spacing } from "@/constants/theme"
import { useTheme } from "@/contexts/theme"
import { Text } from "../Text"

export type NumberPickerProps = {
  value: number
  onChange: (value: number) => void
  min: number
  max: number
  a11ySuffix: string
}

export const NumberPicker = ({ value, onChange, min, max, a11ySuffix }: NumberPickerProps) => {
  const {
    colors: { choice },
  } = useTheme()

  const numbers = Array.from({ length: max - min + 1 }, (_, index) => min + index)

  return (
    <View accessibilityRole="radiogroup" style={styles.container}>
      {numbers.map(number => {
        const selected = number === value

        return (
          <Pressable
            key={number}
            onPress={() => onChange(number)}
            accessibilityRole="radio"
            accessibilityState={{ selected }}
            accessibilityLabel={`${number} ${a11ySuffix}`}
            style={[
              styles.item,
              {
                borderColor: selected ? choice.selectedBorder : choice.border,
                backgroundColor: selected ? choice.pill.selectedBackground : choice.pill.background,
              },
            ]}
          >
            <Text
              variant="panelTitle"
              color={selected ? choice.pill.selectedText : choice.pill.text}
              style={styles.label}
            >
              {number}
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
    gap: spacing[1.5],
  },
  item: {
    flex: 1,
    height: 52,
    borderRadius: radii.lg,
    borderWidth: 1.5,
    alignItems: "center",
    justifyContent: "center",
  },
  label: {
    fontSize: fontSize.lg,
  },
})
