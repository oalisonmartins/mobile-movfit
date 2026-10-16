import { minutesToSeconds, secondsToMinutes } from "date-fns"
import { router } from "expo-router"
import { Plus, Sparkles, X } from "lucide-react-native"
import { useEffect, useState } from "react"
import { Pressable, ScrollView, View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { toast } from "sonner-native"
import { Button } from "@/components/Button"
import { ErrorState, InfoNote, ScreenSkeleton } from "@/components/Feedback"
import { Field, SegmentedTabs, SwitchRow, TextField, UnitInput } from "@/components/Inputs"
import { BackHeader, Panel, StickyFooter } from "@/components/Layout"
import { Text } from "@/components/Text"
import { WEEK_DAY_LABELS } from "@/constants/labels"
import { WORKOUT_GOAL_OPTIONS } from "@/constants/options"
import { MAX_SUGGESTED_SESSION_MINUTES } from "@/constants/workout-templates"
import { useTheme } from "@/contexts/theme"
import type { WorkoutGoal } from "@/enums/workout"
import { useCreateWorkoutPlan } from "@/hooks/mutations/workout/use-create-workout-plan"
import { useWorkoutPreference } from "@/hooks/queries/workout/use-workout-preference"
import { type DayDraft, type ExerciseDraft } from "@/types/workout-draft"
import { parseInteger } from "@/utils/numbers/parse-integer"
import { suggestWorkoutPlan } from "@/utils/workouts/suggest-workout-plan"

export default function NewWorkoutScreen() {
  const { colors, sizes, spacing } = useTheme()
  const insets = useSafeAreaInsets()
  const preference = useWorkoutPreference()
  const createPlan = useCreateWorkoutPlan()
  const [name, setName] = useState("Meu plano")
  const [goal, setGoal] = useState<WorkoutGoal>("HYPERTROPHY")
  const [days, setDays] = useState<DayDraft[]>([])
  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    if (!preference.data || days.length) return
    setGoal(preference.data.goal)
    setDays(suggestWorkoutPlan(preference.data))
  }, [preference.data, days.length])

  const maxMinutes = secondsToMinutes(preference.data?.availableTimePerDayInSeconds ?? 0)
  const maxDays = preference.data?.availableDaysPerWeek ?? 7

  const updateDay = (i: number, patch: Partial<DayDraft>) =>
    setDays(ds => ds.map((d, idx) => (idx === i ? { ...d, ...patch } : d)))
  const updateExercise = (i: number, j: number, patch: Partial<ExerciseDraft>) =>
    updateDay(i, { exercises: days[i].exercises.map((e, idx) => (idx === j ? { ...e, ...patch } : e)) })

  const validate = () => {
    const e: Record<string, string> = {}
    if (name.trim().length < 3) e.name = "Dê um nome ao plano"
    const training = days.filter(d => !d.isRest)
    if (!training.length) e.days = "Marque ao menos um dia de treino"
    if (training.length > maxDays)
      e.days = `Sua preferência permite até ${maxDays} dias de treino por semana (${training.length} marcados)`
    days.forEach((d, i) => {
      if (d.isRest) return
      if (!d.name.trim()) e[`${i}.name`] = "Dê um nome ao treino"
      const min = parseInteger(d.minutes)
      if (min <= 0) e[`${i}.minutes`] = "Informe a duração"
      else if (maxMinutes && min > maxMinutes) e[`${i}.minutes`] = `Máximo de ${maxMinutes} min por sessão`
      if (!d.exercises.length) e[`${i}.exercises`] = "Adicione ao menos um exercício ou marque como descanso"
      d.exercises.forEach((x, j) => {
        if (x.name.trim().length < 2 || parseInteger(x.sets) < 1 || parseInteger(x.reps) < 1)
          e[`${i}.exercises`] = `Exercício ${j + 1}: informe nome, séries e repetições`
      })
    })
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const submit = () => {
    if (!validate()) {
      toast.error("Revise os campos destacados")
      return
    }
    createPlan.mutate(
      {
        name: name.trim(),
        goal,
        workoutDays: days.map(d => ({
          weekDay: d.weekDay,
          isRest: d.isRest,
          name: d.isRest ? "Descanso" : d.name.trim(),
          estimatedDurationInSeconds: d.isRest ? 0 : minutesToSeconds(parseInteger(d.minutes)),
          exercises: d.isRest
            ? []
            : d.exercises.map((x, order) => ({
                name: x.name.trim(),
                order,
                sets: parseInteger(x.sets),
                reps: parseInteger(x.reps),
                restTimeInSeconds: parseInteger(x.rest),
              })),
        })),
      },
      {
        onSuccess: () => {
          toast.success("Plano de treino criado!")
          router.back()
        },
        onError: e => toast.error(e.message),
      },
    )
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.surface.background }}>
      <BackHeader title="Novo plano de treino" onBack={() => router.back()} />
      {preference.isPending ? (
        <View style={{ padding: sizes.screen.paddingX }}>
          <ScreenSkeleton />
        </View>
      ) : preference.isError ? (
        <View style={{ padding: sizes.screen.paddingX }}>
          <ErrorState message={preference.error.message} onRetry={() => preference.refetch()} />
        </View>
      ) : (
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{
            padding: sizes.screen.paddingX,
            gap: sizes.screen.sectionGap,
            paddingBottom: sizes.screen.contentBottomWithFooter + insets.bottom,
          }}
        >
          <InfoNote icon={Sparkles}>
            Montamos uma sugestão com {maxDays} dias de treino de até {maxMinutes} min, a partir das suas preferências.
            Ajuste como quiser antes de salvar.
          </InfoNote>
          <TextField label="Nome do plano" value={name} onChangeText={setName} error={errors.name} maxLength={60} />
          <Field label="Objetivo">
            <SegmentedTabs fullWidth options={WORKOUT_GOAL_OPTIONS} value={goal} onChange={setGoal} />
          </Field>
          {errors.days ? (
            <Text variant="caption" tone="danger">
              {errors.days}
            </Text>
          ) : null}

          {days.map((day, i) => (
            <Panel key={day.weekDay}>
              <SwitchRow
                first
                label={WEEK_DAY_LABELS[day.weekDay]}
                description={day.isRest ? "Dia de descanso" : "Dia de treino"}
                value={!day.isRest}
                onValueChange={on =>
                  updateDay(i, {
                    isRest: !on,
                    minutes:
                      on && parseInteger(day.minutes) === 0
                        ? String(Math.min(MAX_SUGGESTED_SESSION_MINUTES, maxMinutes))
                        : day.minutes,
                  })
                }
              />
              {!day.isRest ? (
                <>
                  <View style={{ flexDirection: "row", gap: spacing[3] }}>
                    <View style={{ flex: 2 }}>
                      <TextField
                        label="Treino"
                        placeholder="Ex.: Peito e tríceps"
                        value={day.name}
                        onChangeText={t => updateDay(i, { name: t })}
                        error={errors[`${i}.name`]}
                      />
                    </View>
                    <View style={{ flex: 1 }}>
                      <UnitInput
                        label="Duração"
                        unit="min"
                        keyboardType="number-pad"
                        value={day.minutes}
                        onChangeText={t => updateDay(i, { minutes: t })}
                        error={errors[`${i}.minutes`]}
                      />
                    </View>
                  </View>
                  {day.exercises.map((x, j) => (
                    <View key={`${day.weekDay}-${String(j)}`} style={{ gap: spacing[2] }}>
                      <View style={{ flexDirection: "row", alignItems: "flex-end", gap: spacing[2] }}>
                        <View style={{ flex: 1 }}>
                          <TextField
                            label={`Exercício ${j + 1}`}
                            value={x.name}
                            onChangeText={t => updateExercise(i, j, { name: t })}
                          />
                        </View>
                        <Pressable
                          onPress={() => updateDay(i, { exercises: day.exercises.filter((_, idx) => idx !== j) })}
                          accessibilityRole="button"
                          accessibilityLabel={`Remover exercício ${j + 1}`}
                          style={{
                            width: sizes.minTouch,
                            height: sizes.input.height,
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <X size={sizes.icon.md} color={colors.text.muted} />
                        </Pressable>
                      </View>
                      <View style={{ flexDirection: "row", gap: spacing[2] }}>
                        <View style={{ flex: 1 }}>
                          <UnitInput
                            unit="séries"
                            keyboardType="number-pad"
                            value={x.sets}
                            onChangeText={t => updateExercise(i, j, { sets: t })}
                          />
                        </View>
                        <View style={{ flex: 1 }}>
                          <UnitInput
                            unit="reps"
                            keyboardType="number-pad"
                            value={x.reps}
                            onChangeText={t => updateExercise(i, j, { reps: t })}
                          />
                        </View>
                        <View style={{ flex: 1 }}>
                          <UnitInput
                            unit="s"
                            keyboardType="number-pad"
                            value={x.rest}
                            onChangeText={t => updateExercise(i, j, { rest: t })}
                          />
                        </View>
                      </View>
                    </View>
                  ))}
                  {errors[`${i}.exercises`] ? (
                    <Text variant="caption" tone="danger">
                      {errors[`${i}.exercises`]}
                    </Text>
                  ) : null}
                  <Button
                    label="Adicionar exercício"
                    icon={Plus}
                    variant="outline"
                    size="sm"
                    onPress={() =>
                      updateDay(i, { exercises: [...day.exercises, { name: "", sets: "3", reps: "12", rest: "60" }] })
                    }
                  />
                </>
              ) : null}
            </Panel>
          ))}
        </ScrollView>
      )}
      <StickyFooter>
        <Button label="Cancelar" variant="outline" onPress={() => router.back()} />
        <Button label="Salvar plano" onPress={submit} loading={createPlan.isPending} style={{ flex: 1 }} />
      </StickyFooter>
    </View>
  )
}
