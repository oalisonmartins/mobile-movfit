import { router } from "expo-router"
import { Save } from "lucide-react-native"
import { useEffect, useState } from "react"
import { View } from "react-native"
import { toast } from "sonner-native"
import { AppTopbar } from "@/components/AppTopbar"
import { Button } from "@/components/Button"
import { ErrorState, InfoNote, ScreenSkeleton } from "@/components/Feedback"
import { Field, MultiChoice, NumberPicker, Select, SingleChoice, UnitInput } from "@/components/Inputs"
import { KeyValueRow, PageHeader, Panel, PanelTitle, Screen, StickyFooter } from "@/components/Layout"
import {
  EXPERIENCE_LEVEL_LABELS,
  MUSCLE_LABELS,
  SESSIONS_DURATION_LABELS,
  WORKOUT_GOAL_LABELS,
} from "@/constants/labels"
import {
  ACTIVITY_OPTIONS,
  ALLERGY_OPTIONS,
  DIET_GOAL_OPTIONS,
  DIET_TYPE_OPTIONS,
  RESTRICTION_OPTIONS,
} from "@/constants/options"
import { useTheme } from "@/contexts/theme"
import { DietGoal, DietType } from "@/enums/diet"
import { ActivityLevel } from "@/enums/profile"
import { useSavePreferences } from "@/hooks/mutations/profile/use-save-preferences"
import { useDietPreference } from "@/hooks/queries/diet/use-diet-preference"
import { useProfile } from "@/hooks/queries/profile/use-profile"
import { useMe } from "@/hooks/queries/user/use-me"
import { useWorkoutPreference } from "@/hooks/queries/workout/use-workout-preference"
import { heightText, weightText } from "@/schemas/profile"
import { joinLabels } from "@/utils/join-labels"
import { formatDecimal } from "@/utils/numbers/format-decimal"
import { parseDecimal } from "@/utils/numbers/parse-decimal"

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

  const [form, setForm] = useState<FormState | null>(null)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const me = useMe()
  const profile = useProfile(me.data.id)
  const dietPreference = useDietPreference()
  const workoutPreference = useWorkoutPreference()

  const save = useSavePreferences()

  useEffect(() => {
    if (!me.data || !workoutPreference.data || !dietPreference.data || !profile.data || form) return

    setForm({
      heightInCm: String(profile.data.heightInCm),
      currentWeightInKg: formatDecimal(profile.data.currentWeightInKg),
      targetWeightInKg: profile.data.targetWeightInKg ? formatDecimal(profile.data.targetWeightInKg) : "",
      activityLevel: profile.data.activityLevel,
      goal: dietPreference.data.goal,
      dietType: dietPreference.data.dietType,
      mealsPerDay: dietPreference.data.mealsPerDay,
      restrictions: dietPreference.data.restrictions,
      allergies: dietPreference.data.allergies,
    })
  }, [me.data, form, dietPreference.data, profile.data, workoutPreference.data])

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
            <Button label="Novo plano" variant="ghost" size="sm" onPress={() => router.navigate("/workout/new")} />
          }
        />
        <View>
          <KeyValueRow first label="Objetivo" value={WORKOUT_GOAL_LABELS[workoutPreference.data!.goal]} />
          <KeyValueRow label="Nível" value={EXPERIENCE_LEVEL_LABELS[workoutPreference.data!.experienceLevel]} />
          <KeyValueRow label="Sessões" value={SESSIONS_DURATION_LABELS[workoutPreference.data!.sessionsDuration]} />
          <KeyValueRow label="Dias por semana" value={String(workoutPreference.data!.availableDaysPerWeek)} />
          <KeyValueRow
            label="Foco muscular"
            value={joinLabels(
              workoutPreference.data!.emphasizedMuscles.map(muscle => MUSCLE_LABELS[muscle]),
              "Nenhum",
            )}
          />
        </View>
      </Panel>

      <InfoNote>Ao salvar, suas metas de calorias, macros e água são atualizadas a partir destes dados.</InfoNote>
    </Screen>
  )
}
