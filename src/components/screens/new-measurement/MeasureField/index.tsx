import { StyleSheet, TextInput, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import { fonts, radii, spacing } from "@/constants/theme"
import { NEW_MEASUREMENT_COPY } from "@/copies/screens/new-measurement"

const VALUE_FONT_SIZE = 56
const VALUE_LETTER_SPACING = -1.6
const UNIT_FONT_SIZE = 20

type Props = {
  value: string
  placeholder: string
  unit: string
  last: string
  error?: string
  accessibilityLabel: string
  onChangeText: (text: string) => void
  onSubmitEditing: () => void
}

export const MeasureField = ({
  value,
  placeholder,
  unit,
  last,
  error,
  accessibilityLabel,
  onChangeText,
  onSubmitEditing,
}: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const input = colors.input

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.surface.card,
          borderColor: error ? input.borderError : "transparent",
        },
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
          style={[styles.input, { color: colors.text.primary }]}
        />
        <Text style={[styles.unit, { color: colors.text.muted }]}>{unit}</Text>
      </View>
      <Text variant="sm" tone={error ? "danger" : "muted"}>
        {error ?? last}
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    gap: spacing[2.5],
    padding: spacing[5.5],
    borderRadius: radii["3xl"],
    borderWidth: 1,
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
  },
  unit: {
    fontFamily: fonts.bold,
    fontSize: UNIT_FONT_SIZE,
  },
})
