import { Minus, Plus } from "lucide-react-native"
import { TextInput, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import { clamp } from "@/utils/numbers/clamp"
import { parseInteger } from "@/utils/numbers/parse-integer"
import { Field } from "./Field"
import { StepperButton } from "./StepperButton"
import { styles } from "./styles"

type Props = {
  value: number
  onChange: (value: number) => void
  step?: number
  min?: number
  max?: number
  unit?: string
  label?: string
}

export const Stepper = ({
  value,
  onChange,
  step = 10,
  min = 0,
  max = 10000,
  unit,
  label,
}: Props) => {
  const {
    theme: {
      colors: { input },
    },
  } = useUnistyles()

  const change = (next: number) => onChange(clamp(next, min, max))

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
          onPress={() => change(value - step)}
        />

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

        <StepperButton
          icon={Plus}
          accessibilityLabel="Aumentar"
          onPress={() => change(value + step)}
        />
      </View>
    </Field>
  )
}
