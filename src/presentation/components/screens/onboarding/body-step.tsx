import type { FieldError, FieldErrorsImpl, Merge } from "react-hook-form"
import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { BIOLOGICAL_SEX_OPTIONS } from "@/constants/options"
import { spacing } from "@/constants/theme"
import { DEFAULT_UNIT_SYSTEM, UNIT_LABELS } from "@/constants/units"
import { Field, Input, UnitInput } from "@/presentation/components/shared/input"
import { SegmentedControl } from "@/presentation/components/shared/segmented-control"
import {
  describeAge,
  ONBOARDING_BODY_COPY,
} from "@/presentation/copies/screens/onboarding"
import type { ProfileSchemaDraft } from "@/presentation/schemas/onboarding"
import { getAgeFromInputDate } from "@/utils/dates/get-age-from-input-date"
import { maskInputDate } from "@/utils/masks/mask-input-date"

interface BodyStepProps {
  value: ProfileSchemaDraft
  errors?: Merge<FieldError, FieldErrorsImpl<ProfileSchemaDraft>>
  onChange: (value: ProfileSchemaDraft) => void
}

export const BodyStep = ({ value, errors, onChange }: BodyStepProps) => {
  const setField = <Key extends keyof ProfileSchemaDraft>(
    key: Key,
    fieldValue: ProfileSchemaDraft[Key],
  ) => onChange({ ...value, [key]: fieldValue })

  const units = UNIT_LABELS[value.unitSystem ?? DEFAULT_UNIT_SYSTEM]
  const isImperial = value.unitSystem === "IMPERIAL"
  const age = getAgeFromInputDate(value.birthDate ?? "")

  return (
    <View style={styles.container}>
      <Field
        label={ONBOARDING_BODY_COPY.biologicalSex}
        hint={ONBOARDING_BODY_COPY.biologicalSexHint}
        error={errors?.biologicalSex?.message}
      >
        <SegmentedControl
          accessibilityLabel={ONBOARDING_BODY_COPY.biologicalSex}
          options={BIOLOGICAL_SEX_OPTIONS}
          value={value.biologicalSex}
          onChange={biologicalSex => setField("biologicalSex", biologicalSex)}
        />
      </Field>

      <Input
        label={ONBOARDING_BODY_COPY.birthDate}
        aside={age === null ? undefined : describeAge(age)}
        placeholder={ONBOARDING_BODY_COPY.birthDatePlaceholder}
        keyboardType="number-pad"
        maxLength={10}
        value={value.birthDate}
        onChangeText={birthDate =>
          setField("birthDate", maskInputDate(birthDate))
        }
        error={errors?.birthDate?.message}
      />

      <View style={styles.row}>
        <View style={styles.column}>
          <UnitInput
            label={ONBOARDING_BODY_COPY.height}
            unit={units.length}
            placeholder={isImperial ? "70" : "178"}
            keyboardType="number-pad"
            value={value.height}
            onChangeText={height => setField("height", height)}
            error={errors?.height?.message}
          />
        </View>

        <View style={styles.column}>
          <UnitInput
            label={ONBOARDING_BODY_COPY.currentWeight}
            unit={units.weight}
            placeholder={isImperial ? "172,8" : "78,4"}
            value={value.currentWeight}
            onChangeText={currentWeight =>
              setField("currentWeight", currentWeight)
            }
            error={errors?.currentWeight?.message}
          />
        </View>
      </View>

      <UnitInput
        label={ONBOARDING_BODY_COPY.targetWeight}
        aside={ONBOARDING_BODY_COPY.optional}
        hint={ONBOARDING_BODY_COPY.targetWeightHint}
        unit={units.weight}
        placeholder={isImperial ? "163" : "74"}
        value={value.targetWeight}
        onChangeText={targetWeight => setField("targetWeight", targetWeight)}
        error={errors?.targetWeight?.message}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    gap: spacing[5],
  },
  row: {
    flexDirection: "row",
    gap: spacing[4],
  },
  column: {
    flex: 1,
  },
})
