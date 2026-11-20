import { FieldError, FieldErrorsImpl, Merge } from "react-hook-form"
import {
  ChipChoice,
  DaysPerWeekPicker,
  Field,
  MultiChoice,
  SingleChoice,
} from "@/components/common/Input"
import { Settings } from "@/components/common/Settings"
import {
  EXPERIENCE_LEVEL_OPTIONS,
  MUSCLE_OPTIONS,
  SESSIONS_DURATION_OPTIONS,
} from "@/constants/options"
import { WorkoutPreferenceSchemaDraft } from "@/schemas/onboarding"

type Props = {
  value: WorkoutPreferenceSchemaDraft
  onChange: (value: WorkoutPreferenceSchemaDraft) => void
  errors?: Merge<FieldError, FieldErrorsImpl<WorkoutPreferenceSchemaDraft>>
}

export const Workout = ({ value, onChange, errors }: Props) => {
  const set = <K extends keyof WorkoutPreferenceSchemaDraft>(
    key: K,
    fieldValue: WorkoutPreferenceSchemaDraft[K],
  ) => onChange({ ...value, [key]: fieldValue })

  return (
    <>
      <Settings.Section title="Experiência com musculação" variant="plain">
        <Field error={errors?.experienceLevel?.message}>
          <ChipChoice
            options={EXPERIENCE_LEVEL_OPTIONS}
            value={value.experienceLevel}
            onChange={experienceLevel =>
              set("experienceLevel", experienceLevel)
            }
          />
        </Field>
      </Settings.Section>

      <Settings.Section title="Dias por semana" variant="plain">
        <Field error={errors?.availableDaysPerWeek?.message}>
          <DaysPerWeekPicker
            value={value.availableDaysPerWeek}
            onChange={availableDaysPerWeek =>
              set("availableDaysPerWeek", availableDaysPerWeek)
            }
          />
        </Field>
      </Settings.Section>

      <Settings.Section title="Duração das sessões" variant="plain">
        <Field error={errors?.sessionsDuration?.message}>
          <SingleChoice
            options={SESSIONS_DURATION_OPTIONS}
            value={value.sessionsDuration}
            onChange={sessionsDuration =>
              set("sessionsDuration", sessionsDuration)
            }
          />
        </Field>
      </Settings.Section>

      <Settings.Section
        title="Foco muscular"
        footer="Opcional. Escolha até 2 grupos para priorizar no seu plano."
        variant="plain"
      >
        <Field error={errors?.emphasizedMuscles?.message}>
          <MultiChoice
            max={2}
            options={MUSCLE_OPTIONS}
            value={value.emphasizedMuscles}
            onChange={emphasizedMuscles =>
              set("emphasizedMuscles", emphasizedMuscles)
            }
          />
        </Field>
      </Settings.Section>
    </>
  )
}
