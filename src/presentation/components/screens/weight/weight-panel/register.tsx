import { TextInput, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { PROGRESS_COPY } from "@/presentation/copies/screens/progress"
import { Button } from "@/shared/components/button"
import { Text } from "@/shared/components/text"
import { fontSize, fonts, radii, sizes, spacing } from "@/shared/theme"

const { weight: COPY } = PROGRESS_COPY

interface RegisterProps {
  value: string
  unit: string
  error?: string
  isPending: boolean
  onChangeText: (value: string) => void
  onSubmit: () => void
}

export function Register({
  value,
  unit,
  error,
  isPending,
  onChangeText,
  onSubmit,
}: RegisterProps) {
  const {
    theme: { colors },
  } = useUnistyles()
  const input = colors.input

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <View
          style={[
            styles.field,
            { borderColor: error ? input.borderError : input.border },
          ]}
        >
          <TextInput
            value={value}
            onChangeText={onChangeText}
            keyboardType="decimal-pad"
            placeholder={COPY.placeholder}
            placeholderTextColor={input.placeholder}
            selectionColor={input.selection}
            accessibilityLabel={COPY.describeInputLabel(unit)}
            returnKeyType="done"
            onSubmitEditing={onSubmit}
            style={styles.input}
          />

          <Text variant="sm" tone="muted">
            {unit}
          </Text>
        </View>

        <Button
          label={COPY.register}
          size="lg"
          isLoading={isPending}
          onPress={onSubmit}
        />
      </View>

      <Text
        variant="caption"
        tone={error ? "danger" : "muted"}
        style={styles.hint}
      >
        {error ?? COPY.replaceHint}
      </Text>
    </View>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    container: {
      gap: spacing[1.5],
    },
    row: {
      flexDirection: "row",
      gap: spacing[2.5],
    },
    field: {
      flex: 1,
      height: sizes.button.lg,
      flexDirection: "row",
      alignItems: "center",
      gap: spacing[2],
      paddingHorizontal: spacing[4],
      borderRadius: radii.full,
      borderWidth: 1,
      backgroundColor: theme.colors.input.background,
    },
    input: {
      flex: 1,
      minWidth: 0,
      padding: 0,
      fontFamily: fonts.medium,
      fontSize: fontSize.md,
      color: theme.colors.input.text,
    },
    hint: {
      paddingHorizontal: spacing[2],
    },
  }
})
