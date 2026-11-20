import { useEffect, useRef } from "react"
import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Skeleton } from "@/components/common/Feedback"
import { Field, MultiChoice, UnitInput } from "@/components/common/Input"
import { Text } from "@/components/common/Text"
import { MUSCLE_LABELS } from "@/constants/labels"
import { MUSCLE_OPTIONS } from "@/constants/options"
import { UNIT_LABELS } from "@/constants/units"
import { EmphasizedMuscle } from "@/enums/workout"
import { useSuggestedMuscles } from "@/hooks/queries/body-measurement/use-suggested-muscles"
import { BodyMeasurementsDraft } from "@/schemas/onboarding"
import { Props } from "./types"

const DEFAULT_MUSCLES: EmphasizedMuscle[] = ["CHEST", "BICEPS"]

export const MeasurementFields = ({ value, onChange, errors, emphasizedMuscles, unitSystem }: Props) => {
  const {
    theme: { spacing, sizes },
  } = useUnistyles()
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
                unit={UNIT_LABELS[unitSystem].length}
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
