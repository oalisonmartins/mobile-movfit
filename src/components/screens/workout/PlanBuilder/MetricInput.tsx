import * as Haptics from "expo-haptics"
import { Minus, Plus } from "lucide-react-native"
import { type ComponentRef, useRef, useState } from "react"
import { Pressable, TextInput, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import { clamp } from "@/utils/numbers/clamp"
import { formatDecimal } from "@/utils/numbers/format-decimal"
import { parseDecimal } from "@/utils/numbers/parse-decimal"
import { parseInteger } from "@/utils/numbers/parse-integer"
import { StepButton } from "./StepButton"
import { styles } from "./styles"

const MAX_DIGITS = 3

const MAX_DECIMAL_LENGTH = 5

type Props = {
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
}: Props) => {
  const {
    theme: { colors, radii, sizes, spacing, typography },
  } = useUnistyles()
  const inputRef = useRef<ComponentRef<typeof TextInput>>(null)
  const [isFocused, setIsFocused] = useState(false)
  const input = colors.input
  const isDecimal = fractionDigits > 0
  const parsedValue = isDecimal ? parseDecimal(value) : parseInteger(value)
  const numericValue = Number.isFinite(parsedValue) ? parsedValue : min

  const formatValue = (nextValue: number) =>
    isDecimal
      ? formatDecimal(clamp(nextValue, min, max), fractionDigits)
      : String(clamp(nextValue, min, max))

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
            <Text
              variant="caption"
              color={input.unit}
              maxFontSizeMultiplier={1.2}
            >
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
