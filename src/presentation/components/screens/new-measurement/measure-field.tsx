import { TextInput, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  UNIT_FONT_SIZE,
  VALUE_FONT_SIZE,
  VALUE_LETTER_SPACING,
} from "@/presentation/constants/new-measurement/measure-field"
import { NEW_MEASUREMENT_COPY } from "@/presentation/copies/screens/new-measurement"
import { Text } from "@/shared/components/text"
import { fonts, radii, spacing } from "@/shared/theme"

interface MeasureFieldProps {
  value: string
  placeholder: string
  unit: string
  last: string
  error?: string
  accessibilityLabel: string
  onChangeText: (text: string) => void
  onSubmitEditing: () => void
}

export function MeasureField({
  value,
  placeholder,
  unit,
  last,
  error,
  accessibilityLabel,
  onChangeText,
  onSubmitEditing,
}: MeasureFieldProps) {
  const {
    theme: { colors },
  } = useUnistyles()
  const input = colors.input

  return (
    <View
      style={[
        styles.container,
        { borderColor: error ? input.borderError : "transparent" },
      ]}
    >
      <Text variant="label" tone="muted">
        {NEW_MEASUREMENT_COPY.fieldLabel}
      </Text>

      <View style={styles.row}>
        <TextInput
          value={value}
          onChangeText={onChangeText}
          keyboardType="decimal-pad"
          placeholder={placeholder}
          placeholderTextColor={input.placeholder}
          selectionColor={input.selection}
          accessibilityLabel={accessibilityLabel}
          returnKeyType="done"
          onSubmitEditing={onSubmitEditing}
          autoFocus
          style={styles.input}
        />

        <Text style={styles.unit}>{unit}</Text>
      </View>

      <Text variant="sm" tone={error ? "danger" : "muted"}>
        {error ?? last}
      </Text>
    </View>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    container: {
      gap: spacing[2.5],
      padding: spacing[5.5],
      borderRadius: radii["3xl"],
      borderWidth: 1,
      backgroundColor: theme.colors.surface.card,
    },
    row: {
      flexDirection: "row",
      alignItems: "baseline",
      gap: spacing[2],
    },
    input: {
      minWidth: 120,
      maxWidth: 200,
      padding: 0,
      fontFamily: fonts.extrabold,
      fontSize: VALUE_FONT_SIZE,
      letterSpacing: VALUE_LETTER_SPACING,
      color: theme.colors.text.primary,
    },
    unit: {
      fontFamily: fonts.bold,
      fontSize: UNIT_FONT_SIZE,
      color: theme.colors.text.muted,
    },
  }
})
