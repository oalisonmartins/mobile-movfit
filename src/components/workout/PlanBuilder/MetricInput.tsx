import { useState } from "react"
import { StyleSheet, TextInput, View } from "react-native"
import { Text } from "@/components/Text"
import { useTheme } from "@/contexts/theme"

const METRIC_HEIGHT = 40
const MAX_DIGITS = 3

interface MetricInputProps {
  value: string
  unit: string
  accessibilityLabel: string
  onChangeText: (value: string) => void
}

export const MetricInput = ({ value, unit, accessibilityLabel, onChangeText }: MetricInputProps) => {
  const { colors, radii, spacing, typography } = useTheme()
  const [isFocused, setIsFocused] = useState(false)
  const input = colors.input

  return (
    <View
      style={[
        styles.container,
        {
          gap: spacing[1],
          paddingHorizontal: spacing[2],
          borderRadius: radii.control,
          borderWidth: isFocused ? 1.5 : 1,
          borderColor: isFocused ? input.borderFocus : input.border,
          backgroundColor: input.backgroundSubtle,
        },
      ]}
    >
      <TextInput
        value={value}
        onChangeText={onChangeText}
        keyboardType="number-pad"
        maxLength={MAX_DIGITS}
        accessibilityLabel={accessibilityLabel}
        selectionColor={input.selection}
        maxFontSizeMultiplier={1.2}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        style={[styles.input, typography.bodyStrong, { color: input.text }]}
      />
      <Text variant="caption" color={input.unit} numberOfLines={1} maxFontSizeMultiplier={1.2} style={styles.unit}>
        {unit}
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    height: METRIC_HEIGHT,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  input: {
    minWidth: 20,
    paddingVertical: 0,
    textAlign: "right",
  },
  unit: {
    flexShrink: 1,
  },
})
