import * as Haptics from "expo-haptics"
import { type LucideIcon, Minus, Plus } from "lucide-react-native"
import { type ComponentRef, useRef, useState } from "react"
import { Pressable, StyleSheet, TextInput, View } from "react-native"
import { Text } from "@/components/Text"
import { useTheme } from "@/contexts/theme"
import { clamp } from "@/utils/numbers/clamp"
import { formatDecimal } from "@/utils/numbers/format-decimal"
import { parseDecimal } from "@/utils/numbers/parse-decimal"
import { parseInteger } from "@/utils/numbers/parse-integer"

const MAX_DIGITS = 3
const MAX_DECIMAL_LENGTH = 5

interface MetricInputProps {
  label: string
  value: string
  unit?: string
  step: number
  min: number
  max: number
  fractionDigits?: number
  accessibilityLabel: string
  onChangeText: (value: string) => void
}

interface StepButtonProps {
  icon: LucideIcon
  accessibilityLabel: string
  isDisabled: boolean
  onPress: () => void
}

const StepButton = ({ icon: Icon, accessibilityLabel, isDisabled, onPress }: StepButtonProps) => {
  const { colors, radii, sizes } = useTheme()

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled: isDisabled }}
      style={({ pressed }) => [
        styles.button,
        {
          width: sizes.minTouch,
          borderRadius: radii.control,
          backgroundColor: pressed ? colors.button.outline.backgroundPressed : "transparent",
          opacity: isDisabled ? 0.35 : 1,
        },
      ]}
    >
      <Icon size={sizes.icon.sm} color={colors.input.text} strokeWidth={2.5} />
    </Pressable>
  )
}

export const MetricInput = ({
  label,
  value,
  unit,
  step,
  min,
  max,
  fractionDigits = 0,
  accessibilityLabel,
  onChangeText,
}: MetricInputProps) => {
  const { colors, radii, sizes, spacing, typography } = useTheme()
  const inputRef = useRef<ComponentRef<typeof TextInput>>(null)
  const [isFocused, setIsFocused] = useState(false)
  const input = colors.input
  const isDecimal = fractionDigits > 0
  const parsedValue = isDecimal ? parseDecimal(value) : parseInteger(value)
  const numericValue = Number.isFinite(parsedValue) ? parsedValue : min

  const formatValue = (nextValue: number) =>
    isDecimal ? formatDecimal(clamp(nextValue, min, max), fractionDigits) : String(clamp(nextValue, min, max))

  const changeBy = (delta: number) => {
    Haptics.selectionAsync()
    onChangeText(formatValue(numericValue + delta))
  }

  const normalizeOnBlur = () => {
    setIsFocused(false)
    onChangeText(formatValue(numericValue))
  }

  return (
    <View style={[styles.field, { gap: spacing[1] }]}>
      <Text variant="caption" tone="muted">
        {label}
      </Text>
      <View
        style={[
          styles.container,
          {
            height: sizes.minTouch,
            borderRadius: radii.control,
            borderWidth: isFocused ? 1.5 : 1,
            borderColor: isFocused ? input.borderFocus : input.border,
            backgroundColor: input.backgroundSubtle,
          },
        ]}
      >
        <StepButton
          icon={Minus}
          accessibilityLabel={`Diminuir ${accessibilityLabel}`}
          isDisabled={numericValue <= min}
          onPress={() => changeBy(-step)}
        />
        <Pressable
          onPress={() => inputRef.current?.focus()}
          accessible={false}
          style={[styles.value, { gap: spacing[1] }]}
        >
          <TextInput
            ref={inputRef}
            value={value}
            onChangeText={onChangeText}
            keyboardType={isDecimal ? "decimal-pad" : "number-pad"}
            accessibilityLabel={accessibilityLabel}
            maxLength={isDecimal ? MAX_DECIMAL_LENGTH : MAX_DIGITS}
            selectTextOnFocus
            selectionColor={input.selection}
            maxFontSizeMultiplier={1.2}
            onFocus={() => setIsFocused(true)}
            onBlur={normalizeOnBlur}
            style={[styles.input, typography.bodyStrong, { color: input.text }]}
          />
          {unit ? (
            <Text variant="caption" color={input.unit} maxFontSizeMultiplier={1.2}>
              {unit}
            </Text>
          ) : null}
        </Pressable>
        <StepButton
          icon={Plus}
          accessibilityLabel={`Aumentar ${accessibilityLabel}`}
          isDisabled={numericValue >= max}
          onPress={() => changeBy(step)}
        />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  field: {
    flex: 1,
  },
  container: {
    flexDirection: "row",
    alignItems: "center",
  },
  button: {
    height: "100%",
    alignItems: "center",
    justifyContent: "center",
  },
  value: {
    flex: 1,
    height: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  input: {
    minWidth: 24,
    paddingVertical: 0,
    textAlign: "center",
  },
})
