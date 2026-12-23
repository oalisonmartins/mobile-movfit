import { TextInput, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  FIELD_HEIGHT,
  FIELD_WIDTH,
  MAX_LENGTH,
} from "@/presentation/constants/plan-exercise/reps-range-field"
import { Text } from "@/shared/components/text"
import { fontSize, fonts, radii, spacing } from "@/shared/theme"

type Bound = {
  value: string
  accessibilityLabel: string
  onChangeText: (value: string) => void
}

interface RepsRangeFieldProps {
  minimum: Bound
  maximum: Bound
  separator: string
  hasError: boolean
}

export function RepsRangeField({
  minimum,
  maximum,
  separator,
  hasError,
}: RepsRangeFieldProps) {
  const {
    theme: { colors },
  } = useUnistyles()
  const fieldStyle = [
    styles.field,
    {
      backgroundColor: colors.input.backgroundSubtle,
      borderColor: hasError ? colors.input.borderError : colors.input.border,
      color: colors.input.text,
    },
  ]

  function renderField({ value, accessibilityLabel, onChangeText }: Bound) {
    return (
      <TextInput
        value={value}
        onChangeText={text => {
          onChangeText(text.replace(/\D/g, ""))
        }}
        keyboardType="number-pad"
        maxLength={MAX_LENGTH}
        selectTextOnFocus
        accessibilityLabel={accessibilityLabel}
        selectionColor={colors.input.selection}
        style={fieldStyle}
      />
    )
  }

  return (
    <View style={styles.container}>
      {renderField(minimum)}

      <Text variant="sm" tone="muted">
        {separator}
      </Text>

      {renderField(maximum)}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[2],
  },
  field: {
    width: FIELD_WIDTH,
    height: FIELD_HEIGHT,
    borderWidth: 1,
    borderRadius: radii.lg,
    textAlign: "center",
    fontFamily: fonts.extrabold,
    fontSize: fontSize.lg,
    fontVariant: ["tabular-nums"],
  },
})
