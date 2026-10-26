import { KeyValueRow } from "@/components/Layout"
import { Text } from "@/components/Text"
import {
  ACTIVITY_LEVEL_LABELS,
  BIOLOGICAL_SEX_LABELS,
  DIET_TYPE_LABELS,
  EXPERIENCE_LEVEL_LABELS,
  GOAL_LABELS,
  MUSCLE_LABELS,
  SESSIONS_DURATION_LABELS,
} from "@/constants/labels"
import { EmphasizedMuscle } from "@/enums/workout"
import { joinLabels } from "@/utils/join-labels"
import { Draft } from "../draft"
import { SummarySection } from "../SummarySection"

type SummaryProps = {
  draft: Draft
  onEdit: (step: number) => void
}

export const Summary = ({ draft, onEdit }: SummaryProps) => {
  const { profile, dietPreference, workoutPreference, bodyMeasurements } = draft

  const filled = Object.entries(bodyMeasurements).filter(([, value]) => value?.trim())

  return (
    <>
      <SummarySection title="Perfil" onEdit={() => onEdit(0)}>
        <KeyValueRow first label="Objetivo" value={profile.goal ? GOAL_LABELS[profile.goal] : "—"} />
        <KeyValueRow
          label="Sexo biológico"
          value={profile.biologicalSex ? BIOLOGICAL_SEX_LABELS[profile.biologicalSex] : "—"}
        />
        <KeyValueRow label="Nascimento" value={profile.birthDate || "—"} />
        <KeyValueRow label="Altura" value={`${profile.heightInCm} cm`} />
        <KeyValueRow label="Peso atual" value={`${profile.currentWeightInKg} kg`} />
        <KeyValueRow label="Peso alvo" value={profile.targetWeightInKg ? `${profile.targetWeightInKg} kg` : "—"} />
        <KeyValueRow
          label="Atividade"
          value={profile.activityLevel ? ACTIVITY_LEVEL_LABELS[profile.activityLevel] : "—"}
        />
        <KeyValueRow label="Fuso" value={profile.timezone ?? "—"} />
      </SummarySection>

      <SummarySection title="Dieta" onEdit={() => onEdit(1)}>
        <KeyValueRow
          label="Tipo de dieta"
          value={dietPreference.dietType ? DIET_TYPE_LABELS[dietPreference.dietType] : "—"}
        />
        <KeyValueRow label="Refeições por dia" value={String(dietPreference.mealsPerDay)} />
        <KeyValueRow label="Restrições" value={joinLabels(dietPreference.restrictions)} />
        <KeyValueRow label="Alergias" value={joinLabels(dietPreference.allergies)} />
      </SummarySection>

      <SummarySection title="Treino" onEdit={() => onEdit(2)}>
        <KeyValueRow label="Nível" value={EXPERIENCE_LEVEL_LABELS[workoutPreference.experienceLevel]} />
        <KeyValueRow label="Sessões" value={SESSIONS_DURATION_LABELS[workoutPreference.sessionsDuration]} />
        <KeyValueRow label="Dias por semana" value={String(workoutPreference.availableDaysPerWeek)} />
        <KeyValueRow
          label="Foco muscular"
          value={joinLabels(
            workoutPreference.emphasizedMuscles.map(muscle => MUSCLE_LABELS[muscle]),
            "Nenhum",
          )}
        />
      </SummarySection>

      <SummarySection title="Medidas" onEdit={() => onEdit(3)}>
        {filled.length ? (
          filled.map(([muscle, value], i) => (
            <KeyValueRow
              key={muscle}
              first={i === 0}
              label={MUSCLE_LABELS[muscle as EmphasizedMuscle]}
              value={`${value} cm`}
            />
          ))
        ) : (
          <Text tone="muted">Nenhuma medida informada (opcional).</Text>
        )}
      </SummarySection>
    </>
  )
}
