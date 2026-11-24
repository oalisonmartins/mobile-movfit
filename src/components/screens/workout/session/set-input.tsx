import { useEffect, useState } from "react"
import { TextInput } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { fontSize, fonts } from "@/constants/theme"
import {
  INPUT_HEIGHT,
  INPUT_RADIUS,
  MAX_LENGTH,
} from "@/constants/workout/session/set-input"

interface SetInputProps {
  value: number | null
  placeholder: string
  isDecimal?: boolean
  isCompleted?: boolean
  accessibilityLabel: string
  onCommit: (value: number | null) => void
}

const parseValue = (text: string, isDecimal: boolean) => {
  const normalizedText = text.trim().replace(",", ".")

  if (normalizedText === "") {
    return null
  }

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
  isCompleted = false,
  accessibilityLabel,
  onCommit,
}: SetInputProps) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const [text, setText] = useState(formatValue(value))
  const [isFocused, setIsFocused] = useState(false)
  const input = colors.input
  const set = colors.workout.run.set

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
      placeholderTextColor={set.hint}
      keyboardType={isDecimal ? "decimal-pad" : "number-pad"}
      maxLength={MAX_LENGTH}
      editable={!isCompleted}
      selectTextOnFocus
      accessibilityLabel={accessibilityLabel}
      selectionColor={input.selection}
      maxFontSizeMultiplier={1.2}
      onFocus={() => setIsFocused(true)}
      onBlur={() => setIsFocused(false)}
      style={[
        styles.input,
        {
          color: isCompleted ? colors.workout.run.setDone.text : input.text,
          borderColor: isFocused ? input.borderFocus : "transparent",
        },
      ]}
    />
  )
}

const styles = StyleSheet.create(theme => ({
  input: {
    flex: 1,
    height: INPUT_HEIGHT,
    minWidth: 0,
    paddingVertical: 0,
    borderRadius: INPUT_RADIUS,
    borderWidth: 1.5,
    fontFamily: fonts.extrabold,
    fontSize: fontSize.md,
    textAlign: "center",
    fontVariant: ["tabular-nums"],
    backgroundColor: theme.colors.workout.run.set.field,
  },
}))
