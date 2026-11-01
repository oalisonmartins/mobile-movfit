import { type LucideIcon, Minus, Plus } from "lucide-react-native"
import { Pressable, StyleSheet, TextInput, View } from "react-native"
import { fontSize, fonts, radii, sizes, spacing } from "@/constants/theme"
import { useTheme } from "@/contexts/theme"
import { clamp } from "@/utils/numbers/clamp"
import { parseInteger } from "@/utils/numbers/parse-integer"
import { Text } from "../Text"
import { Field } from "./Field"

type StepperProps = {
  value: number
  onChange: (value: number) => void
  step?: number
  min?: number
  max?: number
  unit?: string
  label?: string
}

type StepperButtonProps = {
  icon: LucideIcon
  accessibilityLabel: string
  onPress: () => void
}

const StepperButton = ({ icon: Icon, accessibilityLabel, onPress }: StepperButtonProps) => {
  const { colors } = useTheme()

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: pressed ? colors.button.outline.backgroundPressed : colors.surface.subtle },
      ]}
    >
      <Icon size={sizes.icon.md} color={colors.input.text} />
    </Pressable>
  )
}

export const Stepper = ({ value, onChange, step = 10, min = 0, max = 10000, unit, label }: StepperProps) => {
  const {
    colors: { input },
  } = useTheme()

  const change = (next: number) => onChange(clamp(next, min, max))

  return (
    <Field label={label}>
      <View style={[styles.container, { borderColor: input.border, backgroundColor: input.background }]}>
        <StepperButton icon={Minus} accessibilityLabel="Diminuir" onPress={() => change(value - step)} />

        <View style={styles.value}>
          <TextInput
            value={String(value)}
            onChangeText={text => onChange(Math.min(max, parseInteger(text)))}
            keyboardType="number-pad"
            accessibilityLabel={label ?? "Quantidade"}
            maxFontSizeMultiplier={1.4}
            style={[styles.input, { color: input.text }]}
          />
          {unit ? <Text color={input.unit}>{unit}</Text> : null}
        </View>

        <StepperButton icon={Plus} accessibilityLabel="Aumentar" onPress={() => change(value + step)} />
      </View>
    </Field>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[2],
    padding: 2,
    borderRadius: radii.field,
    borderWidth: 1,
  },
  button: {
    width: sizes.minTouch,
    height: sizes.minTouch,
    borderRadius: radii.control,
    alignItems: "center",
    justifyContent: "center",
  },
  value: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing[1],
  },
  input: {
    minWidth: 48,
    paddingVertical: 0,
    textAlign: "center",
    fontFamily: fonts.extrabold,
    fontSize: fontSize.lg,
  },
})
