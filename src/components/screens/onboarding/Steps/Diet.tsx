import { ChipChoice, Field, MultiChoice, NumberPicker } from "@/components/common/Input"
import { Settings } from "@/components/common/Settings"
import { ALLERGY_OPTIONS, DIET_TYPE_OPTIONS, RESTRICTION_OPTIONS } from "@/constants/options"
import { DietPreferenceDraft } from "@/schemas/onboarding"
import { Errors } from "../draft"

type Props = {
  value: DietPreferenceDraft
  onChange: (value: DietPreferenceDraft) => void
  errors: Errors
}

export const Diet = ({ value, onChange, errors }: Props) => {
  const set = <K extends keyof DietPreferenceDraft>(key: K, fieldValue: DietPreferenceDraft[K]) =>
    onChange({ ...value, [key]: fieldValue })

  return (
    <>
      <Settings.Section title="Tipo de dieta" variant="plain">
        <Field error={errors.dietType}>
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
