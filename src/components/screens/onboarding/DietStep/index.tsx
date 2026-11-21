import type { FieldError, FieldErrorsImpl, Merge } from "react-hook-form"
import { StyleSheet, View } from "react-native"
import { ChoiceChip } from "@/components/common/ChoiceChip"
import { Field, type Option } from "@/components/common/Input"
import { SegmentedControl } from "@/components/common/SegmentedControl"
import {
  ALLERGY_OPTIONS,
  DIET_TYPE_OPTIONS,
  RESTRICTION_OPTIONS,
} from "@/constants/options"
import { spacing } from "@/constants/theme"
import {
  MEALS_PER_DAY_DESCRIPTIONS,
  ONBOARDING_DIET_COPY,
} from "@/copies/screens/onboarding"
import type { DietPreferenceSchemaDraft } from "@/schemas/onboarding"
import { toggleArrayItem } from "@/utils/toggle-array-item"

const MEALS_PER_DAY_OPTIONS: Option<string>[] = [3, 4, 5, 6].map(count => ({
  value: String(count),
  label: String(count),
}))

type Props = {
  value: DietPreferenceSchemaDraft
  onChange: (value: DietPreferenceSchemaDraft) => void
  errors?: Merge<FieldError, FieldErrorsImpl<DietPreferenceSchemaDraft>>
}

export const DietStep = ({ value, onChange, errors }: Props) => {
  const setField = <Key extends keyof DietPreferenceSchemaDraft>(
    key: Key,
    fieldValue: DietPreferenceSchemaDraft[Key],
  ) => onChange({ ...value, [key]: fieldValue })

  return (
    <View style={styles.container}>
      <Field
        label={ONBOARDING_DIET_COPY.dietType}
        error={errors?.dietType?.message}
      >
        <View
          accessibilityRole="radiogroup"
          accessibilityLabel={ONBOARDING_DIET_COPY.dietType}
          style={styles.chips}
        >
          {DIET_TYPE_OPTIONS.map(option => (
            <ChoiceChip
              key={option.value}
              label={option.label}
              isSelected={value.dietType === option.value}
              onPress={() => setField("dietType", option.value)}
            />
          ))}
        </View>
      </Field>

      <Field
        label={ONBOARDING_DIET_COPY.mealsPerDay}
        aside={MEALS_PER_DAY_DESCRIPTIONS[value.mealsPerDay]}
      >
        <SegmentedControl
          accessibilityLabel={ONBOARDING_DIET_COPY.mealsPerDay}
          options={MEALS_PER_DAY_OPTIONS}
          value={String(value.mealsPerDay)}
          onChange={mealsPerDay => setField("mealsPerDay", Number(mealsPerDay))}
        />
      </Field>

      <Field
        label={ONBOARDING_DIET_COPY.restrictions}
        aside={ONBOARDING_DIET_COPY.optional}
      >
        <View style={styles.chips}>
          {RESTRICTION_OPTIONS.map(option => (
            <ChoiceChip
              key={option.value}
              mode="checkbox"
              label={option.label}
              isSelected={value.restrictions.includes(option.value)}
              onPress={() =>
                setField(
                  "restrictions",
                  toggleArrayItem(value.restrictions, option.value),
                )
              }
            />
          ))}
        </View>
      </Field>

      <Field
        label={ONBOARDING_DIET_COPY.allergies}
        aside={ONBOARDING_DIET_COPY.optional}
        hint={ONBOARDING_DIET_COPY.allergiesHint}
      >
        <View style={styles.chips}>
          {ALLERGY_OPTIONS.map(option => (
            <ChoiceChip
              key={option.value}
              mode="checkbox"
              label={option.label}
              isSelected={value.allergies.includes(option.value)}
              onPress={() =>
                setField(
                  "allergies",
                  toggleArrayItem(value.allergies, option.value),
                )
              }
            />
          ))}
        </View>
      </Field>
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
