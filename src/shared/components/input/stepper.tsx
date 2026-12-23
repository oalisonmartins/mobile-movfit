import { Minus, Plus } from "lucide-react-native"
import { TextInput, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/shared/components/text"
import { clamp } from "@/shared/helpers/numbers/clamp"
import { parseInteger } from "@/shared/helpers/numbers/parse-integer"
import { Field } from "./field"
import { StepperButton } from "./stepper-button"
import { styles } from "./styles"

interface StepperProps {
  value: number
  step?: number
  min?: number
  max?: number
  unit?: string
  label?: string
  onChange: (value: number) => void
}

export function Stepper({
  value,
  step = 10,
  min = 0,
  max = 10000,
  unit,
  label,
  onChange,
}: StepperProps) {
  const {
    theme: {
      colors: { input },
    },
  } = useUnistyles()

  function change(next: number) {
    onChange(clamp(next, min, max))
  }

  return (
    <Field label={label}>
      <View
        style={[
          styles.container,
          { borderColor: input.border, backgroundColor: input.background },
        ]}
      >
        <StepperButton
          icon={Minus}
          accessibilityLabel="Diminuir"
          onPress={() => {
            change(value - step)
          }}
        />

        <View style={styles.value}>
          <TextInput
            value={String(value)}
            onChangeText={text => {
              onChange(Math.min(max, parseInteger(text)))
            }}
            keyboardType="number-pad"
            accessibilityLabel={label ?? "Quantidade"}
            maxFontSizeMultiplier={1.4}
            style={[styles.input, { color: input.text }]}
          />

          {!!unit && <Text color={input.unit}>{unit}</Text>}
        </View>

        <StepperButton
          icon={Plus}
          accessibilityLabel="Aumentar"
          onPress={() => {
            change(value + step)
          }}
        />
      </View>
    </Field>
  )
}
