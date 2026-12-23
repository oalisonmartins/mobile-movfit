import type { FieldError, FieldErrorsImpl, Merge } from "react-hook-form"
import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import type { UnitSystem } from "@/application/adapters/profile"
import type { EmphasizedMuscle } from "@/application/adapters/workout"
import { MAX_FOCUS_MUSCLES } from "@/presentation/constants/onboarding/focus-step"
import { MUSCLE_OPTIONS } from "@/presentation/constants/options"
import {
  describeFocusCount,
  ONBOARDING_FOCUS_COPY,
} from "@/presentation/copies/screens/onboarding"
import type { DraftBodyMeasurementsSchema } from "@/presentation/schemas/onboarding"
import { ChoiceChip } from "@/shared/components/choice-chip"
import { Field } from "@/shared/components/input"
import { toggleArrayItem } from "@/shared/helpers/toggle-array-item"
import { spacing } from "@/shared/theme"
import { MeasurementsCard } from "./measurements-card"

interface FocusStepProps {
  muscles: EmphasizedMuscle[]
  measurements: DraftBodyMeasurementsSchema
  unitSystem: UnitSystem
  musclesError?: string
  measurementsErrors?: Merge<
    FieldError,
    FieldErrorsImpl<DraftBodyMeasurementsSchema>
  >
  onMusclesChange: (muscles: EmphasizedMuscle[]) => void
  onMeasurementsChange: (measurements: DraftBodyMeasurementsSchema) => void
}

export function FocusStep({
  muscles,
  measurements,
  unitSystem,
  musclesError,
  measurementsErrors,
  onMusclesChange,
  onMeasurementsChange,
}: FocusStepProps) {
  const isFull = muscles.length >= MAX_FOCUS_MUSCLES

  function toggleMuscle(muscle: EmphasizedMuscle) {
    const nextMuscles = toggleArrayItem(muscles, muscle)

    onMusclesChange(nextMuscles)
    onMeasurementsChange(
      Object.fromEntries(
        nextMuscles.map(selected => {
          return [selected, measurements[selected] ?? ""]
        }),
      ),
    )
  }

  return (
    <View style={styles.container}>
      <Field
        label={ONBOARDING_FOCUS_COPY.muscles}
        aside={describeFocusCount(muscles.length, MAX_FOCUS_MUSCLES)}
        hint={ONBOARDING_FOCUS_COPY.musclesHint}
        error={musclesError}
      >
        <View style={styles.chips}>
          {MUSCLE_OPTIONS.map(option => {
            const isSelected = muscles.includes(option.value)

            return (
              <ChoiceChip
                key={option.value}
                mode="checkbox"
                label={option.label}
                isSelected={isSelected}
                isDisabled={isFull && !isSelected}
                onPress={() => {
                  toggleMuscle(option.value)
                }}
              />
            )
          })}
        </View>
      </Field>

      {muscles.length > 0 && (
        <MeasurementsCard
          muscles={muscles}
          value={measurements}
          unitSystem={unitSystem}
          errors={measurementsErrors}
          onChange={onMeasurementsChange}
        />
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    gap: spacing[5],
  },
  chips: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing[2],
  },
})
