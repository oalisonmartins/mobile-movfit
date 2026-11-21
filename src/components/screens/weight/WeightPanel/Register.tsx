import { StyleSheet, TextInput, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Button } from "@/components/common/Button"
import { Text } from "@/components/common/Text"
import { fontSize, fonts, radii, sizes, spacing } from "@/constants/theme"
import { PROGRESS_COPY } from "@/copies/screens/progress"

const { weight: COPY } = PROGRESS_COPY

type Props = {
  value: string
  unit: string
  error?: string
  isPending: boolean
  onChangeText: (value: string) => void
  onSubmit: () => void
}

export const Register = ({
  value,
  unit,
  error,
  isPending,
  onChangeText,
  onSubmit,
}: Props) => {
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
            {
              backgroundColor: input.background,
              borderColor: error ? input.borderError : input.border,
            },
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
            style={[styles.input, { color: input.text }]}
          />
          <Text variant="sm" tone="muted">
            {unit}
          </Text>
        </View>
        <Button
          label={COPY.register}
          size="lg"
          loading={isPending}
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

const styles = StyleSheet.create({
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
  },
  input: {
    flex: 1,
    minWidth: 0,
    padding: 0,
    fontFamily: fonts.medium,
    fontSize: fontSize.md,
  },
  hint: {
    paddingHorizontal: spacing[2],
  },
})
