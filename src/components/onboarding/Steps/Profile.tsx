import { View } from "react-native"
import { Combobox, Field, Input, SegmentedTabs, Select, SingleChoice, UnitInput } from "@/components/Input"
import { LANGUAGE_OPTIONS } from "@/constants/labels"
import { ACTIVITY_OPTIONS, BIOLOGICAL_SEX_OPTIONS, GOAL_OPTIONS } from "@/constants/options"
import { useTheme } from "@/contexts/theme"
import { ProfileDraft } from "@/schemas/onboarding"
import { getTimezoneOptions } from "@/utils/dates/get-timezone-options"
import { maskInputDate } from "@/utils/masks/mask-input-date"
import { Errors } from "../draft"

const TIMEZONES = getTimezoneOptions()

type ProfileProps = {
  value: ProfileDraft
  onChange: (draft: ProfileDraft) => void
  errors: Errors
}

export const Profile = ({ value, onChange, errors }: ProfileProps) => {
  const { spacing } = useTheme()
  const set = <K extends keyof ProfileDraft>(key: K, v: ProfileDraft[K]) => onChange({ ...value, [key]: v })

  return (
    <View style={{ gap: spacing[4] }}>
      <Field label="Objetivo" error={errors.goal}>
        <SingleChoice options={GOAL_OPTIONS} value={value.goal} onChange={v => set("goal", v)} />
      </Field>

      <Field label="Sexo biológico" error={errors.biologicalSex}>
        <SegmentedTabs
          fullWidth
          options={BIOLOGICAL_SEX_OPTIONS}
          value={value.biologicalSex}
          onChange={v => set("biologicalSex", v)}
        />
      </Field>

      <Input
        label="Data de nascimento"
        placeholder="DD/MM/AAAA"
        keyboardType="number-pad"
        value={value.birthDate}
        onChangeText={text => set("birthDate", maskInputDate(text))}
        error={errors.birthDate}
        maxLength={10}
      />

      <View style={{ flexDirection: "row", gap: spacing[3] }}>
        <View style={{ flex: 1 }}>
          <UnitInput
            label="Altura"
            unit="cm"
            placeholder="178"
            keyboardType="number-pad"
            value={value.heightInCm}
            onChangeText={text => set("heightInCm", text)}
            error={errors.heightInCm}
          />
        </View>

        <View style={{ flex: 1 }}>
          <UnitInput
            label="Peso atual"
            unit="kg"
            placeholder="78,4"
            value={value.currentWeightInKg}
            onChangeText={text => set("currentWeightInKg", text)}
            error={errors.currentWeightInKg}
          />
        </View>
      </View>

      <UnitInput
        label="Peso alvo"
        unit="kg"
        placeholder="74"
        hint="Opcional"
        value={value.targetWeightInKg}
        onChangeText={text => set("targetWeightInKg", text)}
        error={errors.targetWeightInKg}
      />

      <Field label="Nível de atividade" error={errors.activityLevel}>
        <SingleChoice options={ACTIVITY_OPTIONS} value={value.activityLevel} onChange={v => set("activityLevel", v)} />
      </Field>

      <Combobox
        label="Fuso horário"
        sheetTitle="Escolha seu fuso horário"
        options={TIMEZONES}
        value={value.timezone}
        onChange={value => set("timezone", value)}
        error={errors.timezone}
      />

      <Select label="Idioma" options={[...LANGUAGE_OPTIONS]} value={value.locale} onChange={v => set("locale", v)} />
    </View>
  )
}
