import { FieldError, FieldErrorsImpl, Merge } from "react-hook-form"
import {
  ChipChoice,
  Field,
  MultiChoice,
  NumberPicker,
} from "@/components/common/Input"
import { Settings } from "@/components/common/Settings"
import {
  ALLERGY_OPTIONS,
  DIET_TYPE_OPTIONS,
  RESTRICTION_OPTIONS,
} from "@/constants/options"
import { DietPreferenceSchemaDraft } from "@/schemas/onboarding"

type Props = {
  value: DietPreferenceSchemaDraft
  onChange: (value: DietPreferenceSchemaDraft) => void
  errors?: Merge<FieldError, FieldErrorsImpl<DietPreferenceSchemaDraft>>
}

export const Diet = ({ value, onChange, errors }: Props) => {
  const set = <K extends keyof DietPreferenceSchemaDraft>(
    key: K,
    fieldValue: DietPreferenceSchemaDraft[K],
  ) => onChange({ ...value, [key]: fieldValue })

  return (
    <>
      <Settings.Section title="Tipo de dieta" variant="plain">
        <Field error={errors?.dietType?.message}>
          <ChipChoice
            options={DIET_TYPE_OPTIONS}
            value={value.dietType}
            onChange={dietType => set("dietType", dietType)}
          />
        </Field>
      </Settings.Section>

      <Settings.Section title="Refeições por dia" variant="plain">
        <NumberPicker
          min={3}
          max={6}
          value={value.mealsPerDay}
          onChange={mealsPerDay => set("mealsPerDay", mealsPerDay)}
          a11ySuffix="refeições por dia"
        />
      </Settings.Section>

      <Settings.Section title="Restrições" variant="plain">
        <MultiChoice
          options={RESTRICTION_OPTIONS}
          value={value.restrictions}
          onChange={restrictions => set("restrictions", restrictions)}
        />
      </Settings.Section>

      <Settings.Section
        title="Alergias"
        footer="Opcional. Deixamos de fora do seu plano os alimentos que você marcar."
        variant="plain"
      >
        <MultiChoice
          options={ALLERGY_OPTIONS}
          value={value.allergies}
          onChange={allergies => set("allergies", allergies)}
        />
      </Settings.Section>
    </>
  )
}
