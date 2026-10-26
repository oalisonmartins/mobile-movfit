import { useEffect, useRef } from "react"
import { View } from "react-native"
import { InfoNote, Skeleton } from "@/components/Feedback"
import { Field, MultiChoice, UnitInput } from "@/components/Input"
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

export const BodyMeasurements = ({ value, onChange, errors, emphasizedMuscles }: BodyMeasurementsProps) => {
  const { spacing } = useTheme()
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

  return (
    <View style={{ gap: spacing[4] }}>
      <InfoNote>
        Meça com fita métrica, sem apertar, sempre no mesmo horário. Deixe em branco o que não quiser medir.
      </InfoNote>

      <Field label="Músculos">
        <MultiChoice
          options={MUSCLE_OPTIONS}
          value={muscles}
          onChange={next => {
            const copy: BodyMeasurementsDraft = {}

            for (const m of next) {
              copy[m] = value[m] ?? ""
            }

            onChange(copy)
          }}
        />
      </Field>

      {isLoadingSuggestedMuscles ? (
        <Skeleton height={48} />
      ) : (
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: spacing[3] }}>
          {muscles.map(muscle => (
            <View key={muscle} style={{ width: "47.5%" }}>
              <UnitInput
                label={MUSCLE_LABELS[muscle]}
                unit="cm"
                placeholder="0"
                value={value[muscle] ?? ""}
                onChangeText={text => onChange({ ...value, [muscle]: text })}
                error={errors[muscle]}
              />
            </View>
          ))}
        </View>
      )}
    </View>
  )
}
