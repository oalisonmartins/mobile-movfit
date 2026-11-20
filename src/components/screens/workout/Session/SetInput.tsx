import { useEffect, useState } from "react"
import { StyleSheet, TextInput } from "react-native"
import { useUnistyles } from "react-native-unistyles"

const INPUT_HEIGHT = 40
const MAX_LENGTH = 6

type Props = {
  value: number | null
  placeholder: string
  isDecimal?: boolean
  isDisabled?: boolean
  accessibilityLabel: string
  onCommit: (value: number | null) => void
}

const parseValue = (text: string, isDecimal: boolean) => {
  const normalizedText = text.trim().replace(",", ".")

  if (normalizedText === "") return null

  const parsedValue = isDecimal
    ? Number(normalizedText)
    : Number.parseInt(normalizedText, 10)

  return Number.isFinite(parsedValue) && parsedValue >= 0 ? parsedValue : null
}

const formatValue = (value: number | null) =>
  value === null ? "" : String(value).replace(".", ",")

export const SetInput = ({
  value,
  placeholder,
  isDecimal = false,
  isDisabled = false,
  accessibilityLabel,
  onCommit,
}: Props) => {
  const {
    theme: { colors, radii, typography },
  } = useUnistyles()
  const [text, setText] = useState(formatValue(value))
  const [isFocused, setIsFocused] = useState(false)
  const input = colors.input

  useEffect(() => {
    setText(currentText =>
      parseValue(currentText, isDecimal) === value
        ? currentText
        : formatValue(value),
    )
  }, [value, isDecimal])

  const changeText = (nextText: string) => {
    setText(nextText)
    onCommit(parseValue(nextText, isDecimal))
  }

  return (
    <TextInput
      value={text}
      onChangeText={changeText}
      placeholder={placeholder}
      placeholderTextColor={input.placeholder}
      keyboardType={isDecimal ? "decimal-pad" : "number-pad"}
      maxLength={MAX_LENGTH}
      editable={!isDisabled}
      selectTextOnFocus
      accessibilityLabel={accessibilityLabel}
      selectionColor={input.selection}
      maxFontSizeMultiplier={1.2}
      onFocus={() => setIsFocused(true)}
      onBlur={() => setIsFocused(false)}
      style={[
        styles.input,
        typography.bodyStrong,
        {
          color: input.text,
          borderRadius: radii.control,
          borderWidth: isFocused ? 1.5 : 1,
          borderColor: isFocused
            ? input.borderFocus
            : isDisabled
              ? "transparent"
              : input.border,
          backgroundColor: isDisabled ? "transparent" : input.backgroundSubtle,
        },
      ]}
    />
  )
}

const styles = StyleSheet.create({
  input: {
    flex: 1,
    height: INPUT_HEIGHT,
    paddingVertical: 0,
    textAlign: "center",
    fontVariant: ["tabular-nums"],
  },
})
