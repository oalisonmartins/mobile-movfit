import { Pencil } from "lucide-react-native"
import { type ReactNode, useEffect } from "react"
import { Pressable, View } from "react-native"

import { useSuggestedMuscles } from "@/api/measures"
import type { EmphasizedMuscle } from "@/api/types"
import { InfoNote, Skeleton } from "@/components/Feedback"
import {
  Combobox,
  DaysPerWeekPicker,
  Field,
  MultiChoice,
  NumberPicker,
  SegmentedTabs,
  Select,
  SingleChoice,
  TextField,
  UnitInput,
} from "@/components/Inputs"
import { KeyValueRow, Panel, PanelTitle } from "@/components/Layout"
import { Text } from "@/components/Text"
import {
  ACTIVITY_LEVEL_LABELS,
  BIOLOGICAL_SEX_LABELS,
  DIET_GOAL_LABELS,
  DIET_TYPE_LABELS,
  EXPERIENCE_LEVEL_LABELS,
  joinLabels,
  LANGUAGE_OPTIONS,
  MUSCLE_LABELS,
  SESSIONS_DURATION_LABELS,
  WORKOUT_GOAL_LABELS,
} from "@/lib/labels"
import {
  ACTIVITY_OPTIONS,
  ALLERGY_OPTIONS,
  BIOLOGICAL_SEX_OPTIONS,
  DIET_GOAL_OPTIONS,
  DIET_TYPE_OPTIONS,
  EXPERIENCE_LEVEL_OPTIONS,
  MUSCLE_OPTIONS,
  RESTRICTION_OPTIONS,
  SESSIONS_DURATION_OPTIONS,
  timezoneOptions,
  WORKOUT_GOAL_OPTIONS,
} from "@/lib/options"
import { maskBrDate } from "@/lib/validation"
import { useTheme } from "@/theme/ThemeProvider"
import type { DietDraft, Draft, Errors, MeasuresDraft, ProfileDraft, WorkoutDraft } from "./draft"

const TIMEZONES = timezoneOptions()

/** Título + descrição de cada passo */
export function StepHeader({
  step,
  total,
  title,
  description,
}: {
  step?: number
  total?: number
  title: string
  description: string
}) {
  const { spacing } = useTheme()
  return (
    <View style={{ gap: spacing[1.5] }}>
      {step ? (
        <Text variant="eyebrow" tone="brand">
          Passo {step} de {total}
        </Text>
      ) : null}
      <Text variant="pageTitle" accessibilityRole="header">
        {title}
      </Text>
      <Text tone="muted">{description}</Text>
    </View>
  )
}

/* ───────────── Perfil ───────────── */

export function ProfileStep({
  value,
  onChange,
  errors,
}: {
  value: ProfileDraft
  onChange: (v: ProfileDraft) => void
  errors: Errors
}) {
  const { spacing } = useTheme()
  const set = <K extends keyof ProfileDraft>(key: K, v: ProfileDraft[K]) => onChange({ ...value, [key]: v })
  return (
    <View style={{ gap: spacing[4] }}>
      <Field label="Sexo biológico" error={errors.biologicalSex}>
        <SegmentedTabs
          fullWidth
          options={BIOLOGICAL_SEX_OPTIONS}
          value={value.biologicalSex}
          onChange={v => set("biologicalSex", v)}
        />
      </Field>
      <TextField
        label="Data de nascimento"
        placeholder="DD/MM/AAAA"
        keyboardType="number-pad"
        value={value.birthDate}
        onChangeText={t => set("birthDate", maskBrDate(t))}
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
            onChangeText={t => set("heightInCm", t)}
            error={errors.heightInCm}
          />
        </View>
        <View style={{ flex: 1 }}>
          <UnitInput
            label="Peso atual"
            unit="kg"
            placeholder="78,4"
            value={value.currentWeightInKg}
            onChangeText={t => set("currentWeightInKg", t)}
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
        onChangeText={t => set("targetWeightInKg", t)}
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
        onChange={v => set("timezone", v)}
        error={errors.timezone}
      />
      <Select label="Idioma" options={[...LANGUAGE_OPTIONS]} value={value.locale} onChange={v => set("locale", v)} />
    </View>
  )
}

/* ───────────── Dieta ───────────── */

export function DietStep({
  value,
  onChange,
  errors,
}: {
  value: DietDraft
  onChange: (v: DietDraft) => void
  errors: Errors
}) {
  const { spacing } = useTheme()
  const set = <K extends keyof DietDraft>(key: K, v: DietDraft[K]) => onChange({ ...value, [key]: v })
  return (
    <View style={{ gap: spacing[4] }}>
      <Field label="Objetivo" error={errors.goal}>
        <SingleChoice options={DIET_GOAL_OPTIONS} value={value.goal} onChange={v => set("goal", v)} />
      </Field>
      <Field label="Tipo de dieta" error={errors.dietType}>
        <SingleChoice
          columns={2}
          options={DIET_TYPE_OPTIONS}
          value={value.dietType}
          onChange={v => set("dietType", v)}
        />
      </Field>
      <Field label="Restrições">
        <MultiChoice options={RESTRICTION_OPTIONS} value={value.restrictions} onChange={v => set("restrictions", v)} />
      </Field>
      <Field label="Alergias">
        <MultiChoice options={ALLERGY_OPTIONS} value={value.allergies} onChange={v => set("allergies", v)} />
      </Field>
      <Field label="Refeições por dia">
        <NumberPicker
          min={3}
          max={6}
          value={value.mealsPerDay}
          onChange={v => set("mealsPerDay", v)}
          a11ySuffix="refeições por dia"
        />
      </Field>
    </View>
  )
}

/* ───────────── Treino ───────────── */

export function WorkoutStep({
  value,
  onChange,
  errors,
}: {
  value: WorkoutDraft
  onChange: (v: WorkoutDraft) => void
  errors: Errors
}) {
  const { spacing } = useTheme()
  const set = <K extends keyof WorkoutDraft>(key: K, v: WorkoutDraft[K]) => onChange({ ...value, [key]: v })
  return (
    <View style={{ gap: spacing[4] }}>
      <Field label="Nível de experiência" error={errors.experienceLevel}>
        <SegmentedTabs
          fullWidth
          options={EXPERIENCE_LEVEL_OPTIONS}
          value={value.experienceLevel}
          onChange={v => set("experienceLevel", v)}
        />
      </Field>
      <Field label="Foco muscular" hint="Escolha até 2 grupos" error={errors.emphasizedMuscles}>
        <MultiChoice
          max={2}
          options={MUSCLE_OPTIONS}
          value={value.emphasizedMuscles}
          onChange={v => set("emphasizedMuscles", v)}
        />
      </Field>
      <Field label="Dias disponíveis por semana" error={errors.availableDaysPerWeek}>
        <DaysPerWeekPicker value={value.availableDaysPerWeek} onChange={v => set("availableDaysPerWeek", v)} />
      </Field>
      <Field label="Duração das sessões" error={errors.sessionsDuration}>
        <SingleChoice
          options={SESSIONS_DURATION_OPTIONS}
          value={value.sessionsDuration}
          onChange={v => set("sessionsDuration", v)}
        />
      </Field>
      <Field label="Objetivo" error={errors.goal}>
        <SingleChoice options={WORKOUT_GOAL_OPTIONS} value={value.goal} onChange={v => set("goal", v)} />
      </Field>
    </View>
  )
}

/* ───────────── Medidas (opcional) ───────────── */

export function MeasuresStep({
  value,
  onChange,
  errors,
  emphasized,
}: {
  value: MeasuresDraft
  onChange: (v: MeasuresDraft) => void
  errors: Errors
  emphasized: EmphasizedMuscle[]
}) {
  const { spacing } = useTheme()
  const suggested = useSuggestedMuscles()
  const muscles = Object.keys(value) as EmphasizedMuscle[]

  // Pré-seleciona o foco muscular + sugestões da API na primeira visita
  // biome-ignore lint/correctness/useExhaustiveDependencies: roda só quando as sugestões chegam
  useEffect(() => {
    if (muscles.length || suggested.isPending) return
    const initial = [...new Set([...emphasized, ...(suggested.data?.suggestedMuscles ?? ["CHEST", "BICEPS"])])]
    onChange(Object.fromEntries(initial.map(m => [m, ""])))
  }, [suggested.isPending])

  return (
    <View style={{ gap: spacing[4] }}>
      <InfoNote>
        Meça com fita métrica, sem apertar, sempre no mesmo horário. Deixe em branco o que não quiser medir.
      </InfoNote>
      <Field label="Músculos">
        <MultiChoice
          options={MUSCLE_OPTIONS}
          value={muscles}
          onChange={next => {
            const copy: MeasuresDraft = {}
            for (const m of next) copy[m] = value[m] ?? ""
            onChange(copy)
          }}
        />
      </Field>
      {suggested.isPending ? (
        <Skeleton height={48} />
      ) : (
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: spacing[3] }}>
          {muscles.map(m => (
            <View key={m} style={{ width: "47.5%" }}>
              <UnitInput
                label={MUSCLE_LABELS[m]}
                unit="cm"
                placeholder="0"
                value={value[m] ?? ""}
                onChangeText={t => onChange({ ...value, [m]: t })}
                error={errors[m]}
              />
            </View>
          ))}
        </View>
      )}
    </View>
  )
}

/* ───────────── Resumo ───────────── */

function SummarySection({ title, onEdit, children }: { title: string; onEdit: () => void; children: ReactNode }) {
  const { colors, spacing, sizes } = useTheme()
  return (
    <Panel>
      <PanelTitle
        title={title}
        action={
          <Pressable
            onPress={onEdit}
            accessibilityRole="button"
            accessibilityLabel={`Editar ${title}`}
            hitSlop={8}
            style={{ flexDirection: "row", alignItems: "center", gap: spacing[1], minHeight: sizes.minTouch - 12 }}
          >
            <Pencil size={sizes.icon.xs} color={colors.text.brand} />
            <Text variant="label" tone="brand">
              Editar
            </Text>
          </Pressable>
        }
      />
      <View>{children}</View>
    </Panel>
  )
}

export function SummaryStep({ draft, onEdit }: { draft: Draft; onEdit: (step: number) => void }) {
  const { profile: p, diet: d, workout: w, measures } = draft
  const filled = Object.entries(measures).filter(([, v]) => v?.trim())
  return (
    <>
      <SummarySection title="Perfil" onEdit={() => onEdit(0)}>
        <KeyValueRow
          first
          label="Sexo biológico"
          value={p.biologicalSex ? BIOLOGICAL_SEX_LABELS[p.biologicalSex] : "—"}
        />
        <KeyValueRow label="Nascimento" value={p.birthDate || "—"} />
        <KeyValueRow label="Altura" value={`${p.heightInCm} cm`} />
        <KeyValueRow label="Peso atual" value={`${p.currentWeightInKg} kg`} />
        <KeyValueRow label="Peso alvo" value={p.targetWeightInKg ? `${p.targetWeightInKg} kg` : "—"} />
        <KeyValueRow label="Atividade" value={p.activityLevel ? ACTIVITY_LEVEL_LABELS[p.activityLevel] : "—"} />
        <KeyValueRow label="Fuso" value={p.timezone ?? "—"} />
      </SummarySection>
      <SummarySection title="Dieta" onEdit={() => onEdit(1)}>
        <KeyValueRow first label="Objetivo" value={d.goal ? DIET_GOAL_LABELS[d.goal] : "—"} />
        <KeyValueRow label="Tipo de dieta" value={d.dietType ? DIET_TYPE_LABELS[d.dietType] : "—"} />
        <KeyValueRow label="Refeições por dia" value={String(d.mealsPerDay)} />
        <KeyValueRow label="Restrições" value={joinLabels(d.restrictions)} />
        <KeyValueRow label="Alergias" value={joinLabels(d.allergies)} />
      </SummarySection>
      <SummarySection title="Treino" onEdit={() => onEdit(2)}>
        <KeyValueRow first label="Objetivo" value={WORKOUT_GOAL_LABELS[w.goal]} />
        <KeyValueRow label="Nível" value={EXPERIENCE_LEVEL_LABELS[w.experienceLevel]} />
        <KeyValueRow label="Sessões" value={SESSIONS_DURATION_LABELS[w.sessionsDuration]} />
        <KeyValueRow label="Dias por semana" value={String(w.availableDaysPerWeek)} />
        <KeyValueRow
          label="Foco muscular"
          value={joinLabels(
            w.emphasizedMuscles.map(m => MUSCLE_LABELS[m]),
            "Nenhum",
          )}
        />
      </SummarySection>
      <SummarySection title="Medidas" onEdit={() => onEdit(3)}>
        {filled.length ? (
          filled.map(([m, v], i) => (
            <KeyValueRow key={m} first={i === 0} label={MUSCLE_LABELS[m as EmphasizedMuscle]} value={`${v} cm`} />
          ))
        ) : (
          <Text tone="muted">Nenhuma medida informada (opcional).</Text>
        )}
      </SummarySection>
    </>
  )
}
