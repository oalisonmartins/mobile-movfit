import { View } from "react-native"
import { DaysPerWeekPicker, Field, MultiChoice, SegmentedTabs, SingleChoice } from "@/components/Input"
import { EXPERIENCE_LEVEL_OPTIONS, MUSCLE_OPTIONS, SESSIONS_DURATION_OPTIONS } from "@/constants/options"
import { useTheme } from "@/contexts/theme"
import { WorkoutPreferenceDraft } from "@/schemas/onboarding"
import { Errors } from "../draft"

type WorkoutProps = {
  value: WorkoutPreferenceDraft
  onChange: (value: WorkoutPreferenceDraft) => void
  errors: Errors
}

export const Workout = ({ value, onChange, errors }: WorkoutProps) => {
  const { spacing } = useTheme()
  const set = <K extends keyof WorkoutPreferenceDraft>(key: K, v: WorkoutPreferenceDraft[K]) =>
    onChange({ ...value, [key]: v })

  return (
    <View style={{ gap: spacing[4] }}>
      <Field label="Nível de experiência" error={errors.experienceLevel}>
        <SegmentedTabs
          fullWidth
          options={EXPERIENCE_LEVEL_OPTIONS}
          value={value.experienceLevel}
          onChange={value => set("experienceLevel", value)}
        />
      </Field>

      <Field label="Foco muscular" hint="Escolha até 2 grupos" error={errors.emphasizedMuscles}>
        <MultiChoice
          max={2}
          options={MUSCLE_OPTIONS}
          value={value.emphasizedMuscles}
          onChange={value => set("emphasizedMuscles", value)}
        />
      </Field>

      <Field label="Dias disponíveis por semana" error={errors.availableDaysPerWeek}>
        <DaysPerWeekPicker value={value.availableDaysPerWeek} onChange={value => set("availableDaysPerWeek", value)} />
      </Field>

      <Field label="Duração das sessões" error={errors.sessionsDuration}>
        <SingleChoice
          options={SESSIONS_DURATION_OPTIONS}
          value={value.sessionsDuration}
          onChange={value => set("sessionsDuration", value)}
        />
      </Field>
    </View>
  )
}
