import { useEffect, useRef } from "react"
import { View } from "react-native"
import { Disclosure } from "@/components/Disclosure"
import { Skeleton } from "@/components/Feedback"
import { Field, MultiChoice, UnitInput } from "@/components/Input"
import { Settings } from "@/components/Settings"
import { Text } from "@/components/Text"
import { MUSCLE_LABELS } from "@/constants/labels"
import { MUSCLE_OPTIONS } from "@/constants/options"
import { useTheme } from "@/contexts/theme"
import { EmphasizedMuscle } from "@/enums/workout"
import { useSuggestedMuscles } from "@/hooks/queries/body-measurement/use-suggested-muscles"
import { BodyMeasurementsDraft } from "@/schemas/onboarding"
import { Errors } from "../draft"

const DEFAULT_MUSCLES: EmphasizedMuscle[] = ["CHEST", "BICEPS"]

type BodyMeasurementsProps = {
  value: BodyMeasurementsDraft
  onChange: (value: BodyMeasurementsDraft) => void
  errors: Errors
  emphasizedMuscles: EmphasizedMuscle[]
}

const MeasurementFields = ({ value, onChange, errors, emphasizedMuscles }: BodyMeasurementsProps) => {
  const { spacing, sizes } = useTheme()
  const { data: suggestedMuscles, isPending: isLoadingSuggestedMuscles } = useSuggestedMuscles()

  const muscles = Object.keys(value) as EmphasizedMuscle[]
  const hasInitialized = useRef(false)

  useEffect(() => {
    if (hasInitialized.current || isLoadingSuggestedMuscles) {
      return
    }

    hasInitialized.current = true

    if (muscles.length) {
      return
    }

    const suggested = suggestedMuscles?.length ? suggestedMuscles : DEFAULT_MUSCLES
    const initial = [...new Set([...emphasizedMuscles, ...suggested])]

    onChange(Object.fromEntries(initial.map(muscle => [muscle, ""])))
  }, [isLoadingSuggestedMuscles, emphasizedMuscles, muscles.length, onChange, suggestedMuscles])

  const selectMuscles = (selected: EmphasizedMuscle[]) => {
    const next: BodyMeasurementsDraft = {}

    for (const muscle of selected) {
      next[muscle] = value[muscle] ?? ""
    }

    onChange(next)
  }

  return (
    <View style={{ gap: sizes.panel.gap, paddingTop: spacing[2] }}>
      <Field label="O que você quer medir">
        <MultiChoice options={MUSCLE_OPTIONS} value={muscles} onChange={selectMuscles} />
      </Field>

      {isLoadingSuggestedMuscles ? (
        <Skeleton height={sizes.input.height} />
      ) : (
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: spacing[3] }}>
          {muscles.map(muscle => (
            <View key={muscle} style={{ flexBasis: "45%", flexGrow: 1 }}>
              <UnitInput
                label={MUSCLE_LABELS[muscle]}
                unit="cm"
                placeholder="0"
                value={value[muscle] ?? ""}
                onChangeText={measurement => onChange({ ...value, [muscle]: measurement })}
                error={errors[muscle]}
              />
            </View>
          ))}
        </View>
      )}

      <Text variant="caption" tone="muted">
        Meça com fita métrica, sem apertar, sempre no mesmo horário. Deixe em branco o que não quiser medir.
      </Text>
    </View>
  )
}

export const BodyMeasurements = (props: BodyMeasurementsProps) => {
  const hasMeasurements = Object.values(props.value).some(measurement => measurement?.trim())

  return (
    <Settings.Section title="Medidas iniciais" variant="form">
      <Text tone="muted">Opcional. Registrar agora cria o ponto de partida da sua evolução.</Text>

      <Disclosure.Root defaultOpen={hasMeasurements}>
        <Disclosure.Trigger openLabel="Registrar medidas agora" closeLabel="Ocultar medidas" />
        <Disclosure.Content>
          <MeasurementFields {...props} />
        </Disclosure.Content>
      </Disclosure.Root>
    </Settings.Section>
  )
}
