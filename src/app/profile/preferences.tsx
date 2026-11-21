import { router } from "expo-router"
import {
  CalendarDays,
  Gauge,
  RefreshCw,
  Save,
  Target,
  Timer,
} from "lucide-react-native"
import { useEffect, useState } from "react"
import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { toast } from "sonner-native"
import { Button } from "@/components/common/Button"
import { ErrorState, ScreenSkeleton } from "@/components/common/Feedback"
import {
  Field,
  MultiChoice,
  NumberPicker,
  Select,
  SingleChoice,
  UnitInput,
} from "@/components/common/Input"
import {
  BackHeader,
  PageHeader,
  Screen,
  StickyFooter,
} from "@/components/common/Layout"
import { Settings } from "@/components/common/Settings"
import {
  EXPERIENCE_LEVEL_LABELS,
  MUSCLE_LABELS,
  SESSIONS_DURATION_LABELS,
} from "@/constants/labels"
import {
  ACTIVITY_OPTIONS,
  ALLERGY_OPTIONS,
  DIET_TYPE_OPTIONS,
  GOAL_OPTIONS,
  RESTRICTION_OPTIONS,
} from "@/constants/options"
import { DietType } from "@/enums/diet"
import { ActivityLevel, Goal } from "@/enums/profile"
import { useSavePreferences } from "@/hooks/mutations/profile/use-save-preferences"
import { useDietPreference } from "@/hooks/queries/diet/use-diet-preference"
import { useHydrationProgress } from "@/hooks/queries/hydration/use-hydration-progress"
import { useNutritionProgress } from "@/hooks/queries/nutrition/use-nutrition-progress"
import { useProfile } from "@/hooks/queries/profile/use-profile"
import { useMe } from "@/hooks/queries/user/use-me"
import { useWorkoutPreference } from "@/hooks/queries/workout/use-workout-preference"
import { useUnitSystem } from "@/hooks/use-unit-system"
import { heightText, weightText } from "@/schemas/profile"
import { nowInTimezone } from "@/utils/dates/now-in-timezone"
import { toApiDate } from "@/utils/dates/to-api-date"
import { joinLabels } from "@/utils/join-labels"
import { formatDecimal } from "@/utils/numbers/format-decimal"
import { formatNumber } from "@/utils/numbers/format-number"
import { parseDecimal } from "@/utils/numbers/parse-decimal"
import { pickProgress } from "@/utils/nutrition/pick-progress"

interface FormState {
  goal: Goal
  height: string
  currentWeight: string
  targetWeight: string
  activityLevel: ActivityLevel
  dietType: DietType
  mealsPerDay: number
  restrictions: string[]
  allergies: string[]
}

export const PreferencesScreen = () => {
  const {
    theme: { colors, spacing, sizes },
  } = useUnistyles()
  const today = toApiDate(nowInTimezone())

  const [form, setForm] = useState<FormState | null>(null)
  const [savedForm, setSavedForm] = useState<FormState | null>(null)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const me = useMe()
  const profile = useProfile(me.data.id)
  const dietPreference = useDietPreference()
  const workoutPreference = useWorkoutPreference()
  const nutritionProgress = useNutritionProgress(today)
  const hydrationProgress = useHydrationProgress(today)

  const save = useSavePreferences()
  const { unitSystem, units } = useUnitSystem()

  useEffect(() => {
    if (
      !me.data ||
      !workoutPreference.data ||
      !dietPreference.data ||
      !profile.data ||
      form
    )
      return

    const initialForm: FormState = {
      goal: profile.data.goal,
      height: String(profile.data.height),
      currentWeight: formatDecimal(profile.data.currentWeight),
      targetWeight: profile.data.targetWeight
        ? formatDecimal(profile.data.targetWeight)
        : "",
      activityLevel: profile.data.activityLevel,
      dietType: dietPreference.data.dietType,
      mealsPerDay: dietPreference.data.mealsPerDay,
      restrictions: dietPreference.data.restrictions,
      allergies: dietPreference.data.allergies,
    }

    setForm(initialForm)
    setSavedForm(initialForm)
  }, [me.data, form, dietPreference.data, profile.data, workoutPreference.data])

  if (me.isPending || (me.data && !form)) {
    return (
      <Screen
        header={
          <BackHeader title="Metas e preferências" onBack={router.back} />
        }
      >
        <ScreenSkeleton cards={3} />
      </Screen>
    )
  }

  if (me.isError || !form || !me.data) {
    return (
      <Screen
        header={
          <BackHeader title="Metas e preferências" onBack={router.back} />
        }
      >
        <ErrorState message={me.error?.message} onRetry={() => me.refetch()} />
      </Screen>
    )
  }

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) =>
    setForm({ ...form, [key]: value })
  const isDirty = JSON.stringify(form) !== JSON.stringify(savedForm)
  const workout = workoutPreference.data
  const macroColors = colors.progress.macros
  const describeTarget = (
    key: "calories" | "proteins" | "carbohydrates" | "fats",
  ) => formatNumber(pickProgress(nutritionProgress.data, key)?.target ?? 0)

  const submit = () => {
    const nextErrors: Record<string, string> = {}
    const weightSchema = weightText(unitSystem)
    const height = heightText(unitSystem).safeParse(form.height)
    const currentWeight = weightSchema.safeParse(form.currentWeight)
    const targetWeight = form.targetWeight.trim()
      ? weightSchema.safeParse(form.targetWeight)
      : null

    if (!height.success)
      nextErrors.height = height.error.issues[0]?.message ?? ""
    if (!currentWeight.success)
      nextErrors.currentWeight = currentWeight.error.issues[0]?.message ?? ""
    if (targetWeight && !targetWeight.success)
      nextErrors.targetWeight = targetWeight.error.issues[0]?.message ?? ""

    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      toast.error("Revise os campos destacados")
      return
    }

    save.mutate(
      {
        profile: {
          goal: form.goal,
          height: Number(form.height),
          currentWeight: parseDecimal(form.currentWeight),
          ...(form.targetWeight.trim()
            ? { targetWeight: parseDecimal(form.targetWeight) }
            : {}),
          unitSystem,
          activityLevel: form.activityLevel,
        },
        dietPreference: {
          dietType: form.dietType,
          mealsPerDay: form.mealsPerDay,
          restrictions: form.restrictions,
          allergies: form.allergies,
        },
      },
      {
        onSuccess: () => {
          setSavedForm(form)
          toast.success("Preferências salvas e metas recalculadas")
        },
        onError: error => toast.error(error.message),
      },
    )
  }

  return (
    <Screen
      header={<BackHeader title="Metas e preferências" onBack={router.back} />}
      extraBottom={isDirty ? sizes.button.default + spacing[6] : 0}
      footer={
        isDirty ? (
          <StickyFooter aboveDock>
            <Button
              label="Salvar preferências"
              icon={Save}
              onPress={submit}
              loading={save.isPending}
              style={{ flex: 1 }}
            />
          </StickyFooter>
        ) : undefined
      }
    >
      <PageHeader
        title="Preferências"
        subtitle="Seu objetivo e seus hábitos definem as metas do app"
      />

      <Settings.Section
        title="Suas metas diárias"
        footer="Recalculadas sempre que você salva alterações nesta tela."
      >
        <Settings.Stats
          items={[
            {
              label: "Calorias",
              value: describeTarget("calories"),
              unit: "kcal por dia",
              color: macroColors.calories,
              isWide: true,
            },
            {
              label: "Proteína",
              value: describeTarget("proteins"),
              unit: "g",
              color: macroColors.protein,
            },
            {
              label: "Carboidratos",
              value: describeTarget("carbohydrates"),
              unit: "g",
              color: macroColors.carbs,
            },
            {
              label: "Gordura",
              value: describeTarget("fats"),
              unit: "g",
              color: macroColors.fat,
            },
            {
              label: "Água",
              value: formatNumber(
                hydrationProgress.data?.targetConsumption ?? 0,
                1,
              ),
              unit: units.volume,
              color: colors.water.ring,
            },
          ]}
        />
      </Settings.Section>

      <Settings.Section title="Objetivo" variant="form">
        <SingleChoice
          options={GOAL_OPTIONS}
          value={form.goal}
          onChange={goal => set("goal", goal)}
        />
      </Settings.Section>

      <Settings.Section title="Corpo e rotina" variant="form">
        <View style={{ flexDirection: "row", gap: spacing[3] }}>
          <View style={{ flex: 1 }}>
            <UnitInput
              label="Altura"
              unit={units.length}
              keyboardType="number-pad"
              value={form.height}
              onChangeText={height => set("height", height)}
              error={errors.height}
            />
          </View>
          <View style={{ flex: 1 }}>
            <UnitInput
              label="Peso atual"
              unit={units.weight}
              value={form.currentWeight}
              onChangeText={currentWeight =>
                set("currentWeight", currentWeight)
              }
              error={errors.currentWeight}
            />
          </View>
        </View>
        <UnitInput
          label="Peso alvo"
          unit={units.weight}
          hint="Opcional"
          value={form.targetWeight}
          onChangeText={targetWeight => set("targetWeight", targetWeight)}
          error={errors.targetWeight}
        />
        <Select
          label="Nível de atividade"
          options={ACTIVITY_OPTIONS}
          value={form.activityLevel}
          onChange={activityLevel => set("activityLevel", activityLevel)}
        />
      </Settings.Section>

      <Settings.Section title="Alimentação" variant="form">
        <Select
          label="Tipo de dieta"
          options={DIET_TYPE_OPTIONS}
          value={form.dietType}
          onChange={dietType => set("dietType", dietType)}
        />
        <Field label="Refeições por dia">
          <NumberPicker
            min={3}
            max={6}
            value={form.mealsPerDay}
            onChange={mealsPerDay => set("mealsPerDay", mealsPerDay)}
            a11ySuffix="refeições por dia"
          />
        </Field>
        <Field label="Restrições">
          <MultiChoice
            options={RESTRICTION_OPTIONS}
            value={form.restrictions}
            onChange={restrictions => set("restrictions", restrictions)}
          />
        </Field>
        <Field label="Alergias">
          <MultiChoice
            options={ALLERGY_OPTIONS}
            value={form.allergies}
            onChange={allergies => set("allergies", allergies)}
          />
        </Field>
      </Settings.Section>

      {workout ? (
        <Settings.Section
          title="Treino"
          footer="Para mudar estas preferências, gere um novo plano de treino."
        >
          <Settings.Row
            isFirst
            icon={Gauge}
            tone="brand"
            label="Nível"
            value={EXPERIENCE_LEVEL_LABELS[workout.experienceLevel]}
          />
          <Settings.Row
            icon={Timer}
            tone="info"
            label="Sessões"
            value={SESSIONS_DURATION_LABELS[workout.sessionsDuration]}
          />
          <Settings.Row
            icon={CalendarDays}
            tone="success"
            label="Dias por semana"
            value={String(workout.availableDaysPerWeek)}
          />
          <Settings.Row
            icon={Target}
            tone="pink"
            label="Foco muscular"
            value={joinLabels(
              workout.emphasizedMuscles.map(muscle => MUSCLE_LABELS[muscle]),
              "Nenhum",
            )}
          />
          <Settings.Row
            icon={RefreshCw}
            tone="neutral"
            label="Gerar novo plano"
            onPress={() => router.navigate("/workout/editor")}
          />
        </Settings.Section>
      ) : null}
    </Screen>
  )
}

export default PreferencesScreen
