import type { FieldError, FieldErrorsImpl, Merge } from "react-hook-form"
import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { ACTIVITY_OPTIONS } from "@/presentation/constants/options"
import { ONBOARDING_ROUTINE_COPY } from "@/presentation/copies/screens/onboarding"
import type { DraftProfileSchema } from "@/presentation/schemas/onboarding"
import { Field } from "@/shared/components/input"
import { OptionCard } from "@/shared/components/option-card"
import { spacing } from "@/shared/theme"
import { ActivityLevelMeter } from "./activity-level-meter"
import { RegionCard } from "./region-card"

interface RoutineStepProps {
  value: DraftProfileSchema
  errors?: Merge<FieldError, FieldErrorsImpl<DraftProfileSchema>>
  hasRegion?: boolean
  onChange: (value: DraftProfileSchema) => void
}

export function RoutineStep({
  value,
  errors,
  hasRegion = true,
  onChange,
}: RoutineStepProps) {
  function setField<Key extends keyof DraftProfileSchema>(
    key: Key,
    fieldValue: DraftProfileSchema[Key],
  ) {
    onChange({ ...value, [key]: fieldValue })
  }

  return (
    <View style={styles.container}>
      <Field error={errors?.activityLevel?.message}>
        <View
          accessibilityRole="radiogroup"
          accessibilityLabel={ONBOARDING_ROUTINE_COPY.activityLevel}
          style={styles.options}
        >
          {ACTIVITY_OPTIONS.map((option, index) => {
            const isSelected = value.activityLevel === option.value

            return (
              <OptionCard.Root
                key={option.value}
                layout="row"
                isSelected={isSelected}
                onPress={() => {
                  setField("activityLevel", option.value)
                }}
                accessibilityLabel={`${option.label}. ${option.description}`}
              >
                <ActivityLevelMeter level={index} isSelected={isSelected} />

                <OptionCard.Texts>
                  <OptionCard.Title>{option.label}</OptionCard.Title>

                  {!!option.description && (
                    <OptionCard.Description>
                      {option.description}
                    </OptionCard.Description>
                  )}
                </OptionCard.Texts>
              </OptionCard.Root>
            )
          })}
        </View>
      </Field>

      {hasRegion && (
        <RegionCard
          timezone={value.timezone ?? ""}
          locale={value.locale ?? ""}
          unitSystem={value.unitSystem}
          onTimezoneChange={timezone => {
            setField("timezone", timezone)
          }}
          onLocaleChange={locale => {
            setField("locale", locale)
          }}
          onUnitSystemChange={unitSystem => {
            setField("unitSystem", unitSystem)
          }}
        />
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    gap: spacing[5],
  },
  options: {
    gap: spacing[2],
  },
})
