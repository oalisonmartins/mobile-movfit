import { Globe, Languages } from "lucide-react-native"
import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Field, Input, SegmentedTabs, Select, SingleChoice, UnitInput } from "@/components/common/Input"
import { Settings } from "@/components/common/Settings"
import { LANGUAGE_OPTIONS } from "@/constants/labels"
import { ACTIVITY_OPTIONS, BIOLOGICAL_SEX_OPTIONS, GOAL_OPTIONS, UNIT_SYSTEM_OPTIONS } from "@/constants/options"
import { DEFAULT_UNIT_SYSTEM, UNIT_LABELS } from "@/constants/units"
import { ProfileDraft } from "@/schemas/onboarding"
import { getTimezoneOptions } from "@/utils/dates/get-timezone-options"
import { maskInputDate } from "@/utils/masks/mask-input-date"
import { Errors } from "../draft"

const TIMEZONES = getTimezoneOptions()

type Props = {
  value: ProfileDraft
  onChange: (draft: ProfileDraft) => void
  errors: Errors
}

export const Profile = ({ value, onChange, errors }: Props) => {
  const {
    theme: { spacing },
  } = useUnistyles()
  const set = <K extends keyof ProfileDraft>(key: K, fieldValue: ProfileDraft[K]) =>
    onChange({ ...value, [key]: fieldValue })
  const units = UNIT_LABELS[value.unitSystem ?? DEFAULT_UNIT_SYSTEM]
  const isImperial = value.unitSystem === "IMPERIAL"

  return (
    <>
      <Settings.Section title="Objetivo" variant="plain">
        <SingleChoice options={GOAL_OPTIONS} value={value.goal} onChange={goal => set("goal", goal)} />
      </Settings.Section>

      <Settings.Section title="Seu corpo" variant="form">
        <Field label="Sexo biológico" error={errors.biologicalSex}>
          <SegmentedTabs
            fullWidth
            options={BIOLOGICAL_SEX_OPTIONS}
            value={value.biologicalSex}
            onChange={biologicalSex => set("biologicalSex", biologicalSex)}
          />
        </Field>

        <Input
          label="Data de nascimento"
          placeholder="DD/MM/AAAA"
          keyboardType="number-pad"
          value={value.birthDate}
          onChangeText={birthDate => set("birthDate", maskInputDate(birthDate))}
          error={errors.birthDate}
          maxLength={10}
        />

        <Field label="Sistema de medidas" error={errors.unitSystem}>
          <SegmentedTabs
            fullWidth
            options={UNIT_SYSTEM_OPTIONS}
            value={value.unitSystem}
            onChange={unitSystem => set("unitSystem", unitSystem)}
          />
        </Field>

        <View style={{ flexDirection: "row", gap: spacing[3] }}>
          <View style={{ flex: 1 }}>
            <UnitInput
              label="Altura"
              unit={units.length}
              placeholder={isImperial ? "70" : "178"}
              keyboardType="number-pad"
              value={value.height}
              onChangeText={height => set("height", height)}
              error={errors.height}
            />
          </View>
          <View style={{ flex: 1 }}>
            <UnitInput
              label="Peso atual"
              unit={units.weight}
              placeholder={isImperial ? "172,8" : "78,4"}
              value={value.currentWeight}
              onChangeText={currentWeight => set("currentWeight", currentWeight)}
              error={errors.currentWeight}
            />
          </View>
        </View>

        <UnitInput
          label="Peso alvo"
          unit={units.weight}
          placeholder={isImperial ? "163" : "74"}
          hint="Opcional. Ajuda a acompanhar sua evolução."
          value={value.targetWeight}
          onChangeText={targetWeight => set("targetWeight", targetWeight)}
          error={errors.targetWeight}
        />

        <Select
          label="Nível de atividade"
          sheetTitle="Quanto você se movimenta?"
          options={ACTIVITY_OPTIONS}
          value={value.activityLevel}
          onChange={activityLevel => set("activityLevel", activityLevel)}
          error={errors.activityLevel}
        />
      </Settings.Section>

      <Settings.Section
        title="Região e idioma"
        footer={errors.timezone ?? "Detectados no seu aparelho. Usamos o fuso para fechar o seu dia no horário certo."}
      >
        <Settings.SelectRow
          isFirst
          isSearchable
          icon={Globe}
          tone="info"
          label="Fuso"
          sheetTitle="Escolha seu fuso horário"
          options={TIMEZONES}
          value={value.timezone ?? ""}
          onChange={timezone => set("timezone", timezone)}
        />
        <Settings.SelectRow
          icon={Languages}
          tone="brand"
          label="Idioma"
          options={[...LANGUAGE_OPTIONS]}
          value={value.locale ?? ""}
          onChange={locale => set("locale", locale)}
        />
      </Settings.Section>
    </>
  )
}
