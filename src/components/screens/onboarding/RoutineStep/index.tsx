import type { FieldError, FieldErrorsImpl, Merge } from "react-hook-form"
import { StyleSheet, View } from "react-native"
import { Field } from "@/components/common/Input"
import { OptionCard } from "@/components/common/OptionCard"
import { ACTIVITY_OPTIONS } from "@/constants/options"
import { spacing } from "@/constants/theme"
import { ONBOARDING_ROUTINE_COPY } from "@/copies/screens/onboarding"
import type { ProfileSchemaDraft } from "@/schemas/onboarding"
import { ActivityLevelMeter } from "./ActivityLevelMeter"
import { RegionCard } from "./RegionCard"

type Props = {
  value: ProfileSchemaDraft
  onChange: (value: ProfileSchemaDraft) => void
  errors?: Merge<FieldError, FieldErrorsImpl<ProfileSchemaDraft>>
  showRegion?: boolean
}

export const RoutineStep = ({
  value,
  onChange,
  errors,
  showRegion = true,
}: Props) => {
  const setField = <Key extends keyof ProfileSchemaDraft>(
    key: Key,
    fieldValue: ProfileSchemaDraft[Key],
  ) => onChange({ ...value, [key]: fieldValue })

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
                onPress={() => setField("activityLevel", option.value)}
                accessibilityLabel={`${option.label}. ${option.description}`}
              >
                <ActivityLevelMeter level={index} isSelected={isSelected} />
                <OptionCard.Texts>
                  <OptionCard.Title>{option.label}</OptionCard.Title>
                  {option.description ? (
                    <OptionCard.Description>
                      {option.description}
                    </OptionCard.Description>
                  ) : null}
                </OptionCard.Texts>
              </OptionCard.Root>
            )
          })}
        </View>
      </Field>

      {showRegion ? (
        <RegionCard
          timezone={value.timezone ?? ""}
          locale={value.locale ?? ""}
          unitSystem={value.unitSystem}
          onTimezoneChange={timezone => setField("timezone", timezone)}
          onLocaleChange={locale => setField("locale", locale)}
          onUnitSystemChange={unitSystem => setField("unitSystem", unitSystem)}
        />
      ) : null}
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
