import { router } from "expo-router"
import { Save } from "lucide-react-native"
import { useEffect, useState } from "react"
import { View } from "react-native"
import { toast } from "sonner-native"

import { useMe, useSavePreferences } from "@/api/profile"
import type { ActivityLevel, DietGoal, DietType } from "@/api/types"
import { AppTopbar } from "@/components/AppTopbar"
import { Button } from "@/components/Button"
import { ErrorState, InfoNote, ScreenSkeleton } from "@/components/Feedback"
import { Field, MultiChoice, NumberPicker, Select, SingleChoice, UnitInput } from "@/components/Inputs"
import { KeyValueRow, PageHeader, Panel, PanelTitle, Screen, StickyFooter } from "@/components/Layout"
import { formatDecimal, parseDecimal } from "@/lib/format"
import {
  EXPERIENCE_LEVEL_LABELS,
  joinLabels,
  MUSCLE_LABELS,
  SESSIONS_DURATION_LABELS,
  WORKOUT_GOAL_LABELS,
} from "@/lib/labels"
import {
  ACTIVITY_OPTIONS,
  ALLERGY_OPTIONS,
  DIET_GOAL_OPTIONS,
  DIET_TYPE_OPTIONS,
  RESTRICTION_OPTIONS,
} from "@/lib/options"
import { heightText, weightText } from "@/lib/validation"
import { useTheme } from "@/theme/ThemeProvider"

interface FormState {
  heightInCm: string
  currentWeightInKg: string
  targetWeightInKg: string
  activityLevel: ActivityLevel
  goal: DietGoal
  dietType: DietType
  mealsPerDay: number
  restrictions: string[]
  allergies: string[]
}

export default function PreferencesScreen() {
  const { spacing, sizes } = useTheme()
  const me = useMe()
  const save = useSavePreferences()
  const [form, setForm] = useState<FormState | null>(null)
  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    if (!me.data || form) return
    const { profile: p, dietPreference: d } = me.data
    setForm({
      heightInCm: String(p.heightInCm),
      currentWeightInKg: formatDecimal(p.currentWeightInKg),
      targetWeightInKg: p.targetWeightInKg ? formatDecimal(p.targetWeightInKg) : "",
      activityLevel: p.activityLevel,
      goal: d.goal,
      dietType: d.dietType,
      mealsPerDay: d.mealsPerDay,
      restrictions: d.restrictions,
      allergies: d.allergies,
    })
  }, [me.data, form])

  if (me.isPending || (me.data && !form)) {
    return (
      <Screen header={<AppTopbar />}>
        <ScreenSkeleton cards={3} />
      </Screen>
    )
  }

  if (me.isError || !form || !me.data) {
    return (
      <Screen header={<AppTopbar />}>
        <ErrorState message={me.error?.message} onRetry={() => me.refetch()} />
      </Screen>
    )
  }

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => setForm({ ...form, [key]: value })
  const w = me.data.workoutPreference

  const submit = () => {
    const e: Record<string, string> = {}
    const h = heightText.safeParse(form.heightInCm)
    if (!h.success) e.heightInCm = h.error.issues[0]?.message ?? ""
    const cw = weightText.safeParse(form.currentWeightInKg)
    if (!cw.success) e.currentWeightInKg = cw.error.issues[0]?.message ?? ""
    if (form.targetWeightInKg.trim()) {
      const tw = weightText.safeParse(form.targetWeightInKg)
      if (!tw.success) e.targetWeightInKg = tw.error.issues[0]?.message ?? ""
    }
    setErrors(e)
    if (Object.keys(e).length) {
      toast.error("Revise os campos destacados")
      return
    }
    save.mutate(
      {
        profile: {
          heightInCm: Number(form.heightInCm),
          currentWeightInKg: parseDecimal(form.currentWeightInKg),
          ...(form.targetWeightInKg.trim() ? { targetWeightInKg: parseDecimal(form.targetWeightInKg) } : {}),
          activityLevel: form.activityLevel,
        },
        dietPreference: {
          goal: form.goal,
          dietType: form.dietType,
          mealsPerDay: form.mealsPerDay,
          restrictions: form.restrictions,
          allergies: form.allergies,
        },
      },
      {
        onSuccess: () => toast.success("Preferências salvas"),
        onError: err => toast.error(err.message),
      },
    )
  }

  return (
    <Screen
      header={<AppTopbar />}
      extraBottom={sizes.button.default + spacing[6]}
      footer={
        <StickyFooter aboveDock>
          <Button
            label="Salvar preferências"
            icon={Save}
            onPress={submit}
            loading={save.isPending}
            style={{ flex: 1 }}
          />
        </StickyFooter>
      }
    >
      <PageHeader
        eyebrow="Preferências"
        title="Seu perfil e objetivos"
        subtitle="Esses dados são a base do cálculo das suas metas de calorias, macros e água."
      />

      <Panel>
        <PanelTitle title="Perfil" />
        <View style={{ flexDirection: "row", gap: spacing[3] }}>
          <View style={{ flex: 1 }}>
            <UnitInput
              label="Altura"
              unit="cm"
              keyboardType="number-pad"
              value={form.heightInCm}
              onChangeText={t => set("heightInCm", t)}
              error={errors.heightInCm}
            />
          </View>
          <View style={{ flex: 1 }}>
            <UnitInput
              label="Peso atual"
              unit="kg"
              value={form.currentWeightInKg}
              onChangeText={t => set("currentWeightInKg", t)}
              error={errors.currentWeightInKg}
            />
          </View>
        </View>
        <UnitInput
          label="Peso alvo"
          unit="kg"
          hint="Opcional"
          value={form.targetWeightInKg}
          onChangeText={t => set("targetWeightInKg", t)}
          error={errors.targetWeightInKg}
        />
        <Select
          label="Nível de atividade"
          options={ACTIVITY_OPTIONS}
          value={form.activityLevel}
          onChange={v => set("activityLevel", v)}
        />
      </Panel>

      <Panel>
        <PanelTitle title="Dieta" />
        <Field label="Objetivo">
          <SingleChoice options={DIET_GOAL_OPTIONS} value={form.goal} onChange={v => set("goal", v)} />
        </Field>
        <Select
          label="Tipo de dieta"
          options={DIET_TYPE_OPTIONS}
          value={form.dietType}
          onChange={v => set("dietType", v)}
        />
        <Field label="Refeições por dia">
          <NumberPicker
            min={3}
            max={6}
            value={form.mealsPerDay}
            onChange={v => set("mealsPerDay", v)}
            a11ySuffix="refeições por dia"
          />
        </Field>
        <Field label="Restrições">
          <MultiChoice options={RESTRICTION_OPTIONS} value={form.restrictions} onChange={v => set("restrictions", v)} />
        </Field>
        <Field label="Alergias">
          <MultiChoice options={ALLERGY_OPTIONS} value={form.allergies} onChange={v => set("allergies", v)} />
        </Field>
      </Panel>

      <Panel>
        <PanelTitle
          title="Treino"
          description="Resumo das suas preferências de treino"
          action={
            <Button label="Novo plano" variant="ghost" size="sm" onPress={() => router.navigate("/treino/novo")} />
          }
        />
        <View>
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
        </View>
      </Panel>

      <InfoNote>Ao salvar, suas metas de calorias, macros e água são atualizadas a partir destes dados.</InfoNote>
    </Screen>
  )
}
