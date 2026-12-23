import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { Text } from "@/shared/components/text"
import { VALUE_MIN_WIDTH } from "@/shared/constants/stepper"
import { clamp } from "@/shared/helpers/numbers/clamp"
import { fontSize, spacing } from "@/shared/theme"
import { Button } from "./button"

interface StepperProps {
  value: number
  accessibilityLabel: string
  step?: number
  min?: number
  max?: number
  formatValue?: (value: number) => string
  onChange: (value: number) => void
}

export function Stepper({
  value,
  accessibilityLabel,
  step = 1,
  min = 0,
  max = Number.MAX_SAFE_INTEGER,
  formatValue = String,
  onChange,
}: StepperProps) {
  const formattedValue = formatValue(value)
  const canDecrease = value > min
  const canIncrease = value < max

  function change(nextValue: number) {
    onChange(clamp(nextValue, min, max))
  }

  return (
    <View
      accessible
      accessibilityRole="adjustable"
      accessibilityLabel={accessibilityLabel}
      accessibilityValue={{ text: formattedValue }}
      accessibilityActions={[
        { name: "increment", label: `Aumentar ${accessibilityLabel}` },
        { name: "decrement", label: `Diminuir ${accessibilityLabel}` },
      ]}
      onAccessibilityAction={event => {
        if (event.nativeEvent.actionName === "increment") {
          change(value + step)
        }
        if (event.nativeEvent.actionName === "decrement") {
          change(value - step)
        }
      }}
      style={styles.container}
    >
      <Button
        direction="decrease"
        accessibilityLabel={`Diminuir ${accessibilityLabel}`}
        isDisabled={!canDecrease}
        onPress={() => {
          change(value - step)
        }}
      />

      <Text variant="panelTitle" style={styles.value}>
        {formattedValue}
      </Text>

      <Button
        direction="increase"
        accessibilityLabel={`Aumentar ${accessibilityLabel}`}
        isDisabled={!canIncrease}
        onPress={() => {
          change(value + step)
        }}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[1],
  },
  value: {
    minWidth: VALUE_MIN_WIDTH,
    textAlign: "center",
    fontSize: fontSize.lg,
    fontVariant: ["tabular-nums"],
  },
})
