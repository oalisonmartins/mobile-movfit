import type { FieldError, FieldErrorsImpl, Merge } from "react-hook-form"
import { StyleSheet, View } from "react-native"
import { ChoiceChip } from "@/components/common/ChoiceChip"
import { Field } from "@/components/common/Input"
import { MUSCLE_OPTIONS } from "@/constants/options"
import { spacing } from "@/constants/theme"
import {
  describeFocusCount,
  ONBOARDING_FOCUS_COPY,
} from "@/copies/screens/onboarding"
import type { UnitSystem } from "@/enums/profile"
import type { EmphasizedMuscle } from "@/enums/workout"
import type { BodyMeasurementsSchemaDraft } from "@/schemas/onboarding"
import { toggleArrayItem } from "@/utils/toggle-array-item"
import { MeasurementsCard } from "./MeasurementsCard"

const MAX_FOCUS_MUSCLES = 2

type Props = {
  muscles: EmphasizedMuscle[]
  measurements: BodyMeasurementsSchemaDraft
  unitSystem: UnitSystem
  musclesError?: string
  measurementsErrors?: Merge<
    FieldError,
    FieldErrorsImpl<BodyMeasurementsSchemaDraft>
  >
  onMusclesChange: (muscles: EmphasizedMuscle[]) => void
  onMeasurementsChange: (measurements: BodyMeasurementsSchemaDraft) => void
}

export const FocusStep = ({
  muscles,
  measurements,
  unitSystem,
  musclesError,
  measurementsErrors,
  onMusclesChange,
  onMeasurementsChange,
}: Props) => {
  const isFull = muscles.length >= MAX_FOCUS_MUSCLES

  const toggleMuscle = (muscle: EmphasizedMuscle) => {
    const nextMuscles = toggleArrayItem(muscles, muscle)

    onMusclesChange(nextMuscles)
    onMeasurementsChange(
      Object.fromEntries(
        nextMuscles.map(selected => [selected, measurements[selected] ?? ""]),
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
                onPress={() => toggleMuscle(option.value)}
              />
            )
          })}
        </View>
      </Field>

      {muscles.length > 0 ? (
        <MeasurementsCard
          muscles={muscles}
          value={measurements}
          unitSystem={unitSystem}
          errors={measurementsErrors}
          onChange={onMeasurementsChange}
        />
      ) : null}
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
