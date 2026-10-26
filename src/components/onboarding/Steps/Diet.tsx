import { View } from "react-native"
import { Field, MultiChoice, NumberPicker, SingleChoice } from "@/components/Input"
import { ALLERGY_OPTIONS, DIET_TYPE_OPTIONS, RESTRICTION_OPTIONS } from "@/constants/options"
import { useTheme } from "@/contexts/theme"
import { DietPreferenceDraft } from "@/schemas/onboarding"
import { Errors } from "../draft"

type DietProps = {
  value: DietPreferenceDraft
  onChange: (value: DietPreferenceDraft) => void
  errors: Errors
}

export const Diet = ({ value, onChange, errors }: DietProps) => {
  const { spacing } = useTheme()
  const set = <K extends keyof DietPreferenceDraft>(key: K, v: DietPreferenceDraft[K]) =>
    onChange({ ...value, [key]: v })

  return (
    <View style={{ gap: spacing[4] }}>
      <Field label="Tipo de dieta" error={errors.dietType}>
        <SingleChoice
          columns={2}
          options={DIET_TYPE_OPTIONS}
          value={value.dietType}
          onChange={value => set("dietType", value)}
        />
      </Field>

      <Field label="Restrições">
        <MultiChoice
          options={RESTRICTION_OPTIONS}
          value={value.restrictions}
          onChange={value => set("restrictions", value)}
        />
      </Field>

      <Field label="Alergias">
        <MultiChoice options={ALLERGY_OPTIONS} value={value.allergies} onChange={value => set("allergies", value)} />
      </Field>

      <Field label="Refeições por dia">
        <NumberPicker
          min={3}
          max={6}
          value={value.mealsPerDay}
          onChange={value => set("mealsPerDay", value)}
          a11ySuffix="refeições por dia"
        />
      </Field>
    </View>
  )
}
