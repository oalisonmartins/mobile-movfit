import { Pressable, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import { fontSize, radii, sizes, spacing } from "@/constants/theme"

export type NumberPickerProps = {
  value: number
  onChange: (value: number) => void
  min: number
  max: number
  a11ySuffix: string
}

export const NumberPicker = ({
  value,
  onChange,
  min,
  max,
  a11ySuffix,
}: NumberPickerProps) => {
  const {
    theme: {
      colors: { choice },
    },
  } = useUnistyles()

  const numbers = Array.from(
    { length: max - min + 1 },
    (_, index) => min + index,
  )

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
                backgroundColor: selected
                  ? choice.pill.selectedBackground
                  : choice.pill.background,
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
    height: sizes.button.default,
    borderRadius: radii.field,
    borderWidth: 1.5,
    alignItems: "center",
    justifyContent: "center",
  },
  label: {
    fontSize: fontSize.lg,
  },
})
