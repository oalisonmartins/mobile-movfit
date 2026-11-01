import { minutesToSeconds, secondsToMinutes } from "date-fns"
import { router } from "expo-router"
import { Moon, Sparkles } from "lucide-react-native"
import { useEffect, useState } from "react"
import { ScrollView, View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { toast } from "sonner-native"
import { AddButton } from "@/components/AddButton"
import { Button } from "@/components/Button"
import { EmptyState, ErrorState, InfoNote, ScreenSkeleton } from "@/components/Feedback"
import { Input } from "@/components/Input"
import { BackHeader, StickyFooter } from "@/components/Layout"
import { Panel } from "@/components/Panel"
import { SortableList } from "@/components/SortableList"
import { Text } from "@/components/Text"
import { PlanBuilder } from "@/components/workout/PlanBuilder"
import { MAX_SUGGESTED_SESSION_MINUTES } from "@/constants/workout-templates"
import { useTheme } from "@/contexts/theme"
import { useCreateWorkoutPlan } from "@/hooks/mutations/workout/use-create-workout-plan"
import { useWorkoutPreference } from "@/hooks/queries/workout/use-workout-preference"
import type { Exercise } from "@/types/exercise"
import { type DayDraft, type ExerciseDraft } from "@/types/workout-draft"
import { parseInteger } from "@/utils/numbers/parse-integer"
import { createExerciseDraftFromCatalog } from "@/utils/workouts/create-exercise-draft-from-catalog"
import { suggestWorkoutPlan } from "@/utils/workouts/suggest-workout-plan"

export default function NewWorkoutScreen() {
  const { colors, sizes, spacing } = useTheme()
  const insets = useSafeAreaInsets()
  const preference = useWorkoutPreference()
  const createPlan = useCreateWorkoutPlan()
  const [name, setName] = useState("Meu plano")
  const [days, setDays] = useState<DayDraft[]>([])
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [selectedDayIndex, setSelectedDayIndex] = useState(0)
  const [isExerciseSheetOpen, setIsExerciseSheetOpen] = useState(false)
  const [detailsExerciseIndex, setDetailsExerciseIndex] = useState<number | null>(null)

  useEffect(() => {
    if (!preference.data || days.length) return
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
        workoutDays: days.map(d => ({
          weekDay: d.weekDay,
          isRest: d.isRest,
          name: d.isRest ? "Descanso" : d.name.trim(),
          estimatedDurationInSeconds: d.isRest ? 0 : minutesToSeconds(parseInteger(d.minutes)),
          exercises: d.isRest
            ? []
            : d.exercises.map((x, order) => ({
                exerciseId: x.exerciseId,
                name: x.name.trim(),
                order,
                targetSets: parseInteger(x.sets),
                minReps: parseInteger(x.reps),
                maxReps: parseInteger(x.reps),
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

  const invalidDayIndexes = days
    .map((_, index) => index)
    .filter(index => Object.keys(errors).some(key => key.startsWith(`${index}.`)))
  const selectedDay = days[selectedDayIndex]

  const toggleTraining = (index: number, isTraining: boolean) => {
    const day = days[index]

    updateDay(index, {
      isRest: !isTraining,
      minutes:
        isTraining && parseInteger(day.minutes) === 0
          ? String(Math.min(MAX_SUGGESTED_SESSION_MINUTES, maxMinutes))
          : day.minutes,
    })
  }

  const moveExercise = (dayIndex: number, from: number, to: number) => {
    const exercises = [...days[dayIndex].exercises]
    const [moved] = exercises.splice(from, 1)

    if (!moved) {
      return
    }

    exercises.splice(to, 0, moved)
    updateDay(dayIndex, { exercises })
  }

  const removeExercise = (dayIndex: number, exerciseIndex: number) => {
    updateDay(dayIndex, { exercises: days[dayIndex].exercises.filter((_, index) => index !== exerciseIndex) })
  }

  const addExercise = (exercise: Exercise) => {
    if (!selectedDay) {
      return
    }

    updateDay(selectedDayIndex, { exercises: [...selectedDay.exercises, createExerciseDraftFromCatalog(exercise)] })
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
            Sugestão com {maxDays} dias de treino de até {maxMinutes} min. Ajuste como quiser antes de salvar.
          </InfoNote>

          <Input label="Nome do plano" value={name} onChangeText={setName} error={errors.name} maxLength={60} />

          <View style={{ gap: spacing[2] }}>
            <Text variant="label" tone="secondary">
              Semana
            </Text>
            <PlanBuilder.WeekPicker
              days={days}
              selectedIndex={selectedDayIndex}
              invalidIndexes={invalidDayIndexes}
              onSelect={setSelectedDayIndex}
            />
            {errors.days ? (
              <Text variant="caption" tone="danger">
                {errors.days}
              </Text>
            ) : invalidDayIndexes.length > 0 ? (
              <Text variant="caption" tone="danger">
                Revise os dias marcados em vermelho
              </Text>
            ) : null}
          </View>

          {selectedDay && (
            <Panel.Container>
              <PlanBuilder.DayHeader
                weekDay={selectedDay.weekDay}
                isRest={selectedDay.isRest}
                onToggleTraining={isTraining => toggleTraining(selectedDayIndex, isTraining)}
              />

              {selectedDay.isRest ? (
                <EmptyState
                  variant="inline"
                  icon={Moon}
                  title="Dia de descanso. Ative o treino para montar os exercícios."
                />
              ) : (
                <>
                  <View style={{ flexDirection: "row", gap: spacing[3] }}>
                    <View style={{ flex: 3 }}>
                      <Input
                        label="Treino"
                        placeholder="Ex.: Peito e tríceps"
                        value={selectedDay.name}
                        onChangeText={text => updateDay(selectedDayIndex, { name: text })}
                        error={errors[`${selectedDayIndex}.name`]}
                      />
                    </View>
                    <View style={{ flex: 2 }}>
                      <Input
                        label="Duração (min)"
                        keyboardType="number-pad"
                        value={selectedDay.minutes}
                        onChangeText={text => updateDay(selectedDayIndex, { minutes: text })}
                        error={errors[`${selectedDayIndex}.minutes`]}
                      />
                    </View>
                  </View>

                  <Text variant="label" tone="secondary">
                    Exercícios · {selectedDay.exercises.length}
                  </Text>

                  <SortableList.Root onReorder={(from, to) => moveExercise(selectedDayIndex, from, to)}>
                    {selectedDay.exercises.map((exercise, exerciseIndex) => (
                      <SortableList.Item key={`${selectedDay.weekDay}-${String(exerciseIndex)}`} index={exerciseIndex}>
                        <PlanBuilder.Exercise
                          exercise={exercise}
                          isFirst={exerciseIndex === 0}
                          onChange={patch => updateExercise(selectedDayIndex, exerciseIndex, patch)}
                          onOpenDetails={() => setDetailsExerciseIndex(exerciseIndex)}
                        />
                      </SortableList.Item>
                    ))}
                  </SortableList.Root>

                  {errors[`${selectedDayIndex}.exercises`] ? (
                    <Text variant="caption" tone="danger">
                      {errors[`${selectedDayIndex}.exercises`]}
                    </Text>
                  ) : null}

                  <AddButton label="Adicionar exercício" onPress={() => setIsExerciseSheetOpen(true)} />
                </>
              )}
            </Panel.Container>
          )}
        </ScrollView>
      )}
      <StickyFooter>
        <Button label="Cancelar" variant="outline" onPress={() => router.back()} />
        <Button label="Salvar plano" onPress={submit} loading={createPlan.isPending} style={{ flex: 1 }} />
      </StickyFooter>

      <PlanBuilder.ExerciseSheet
        visible={isExerciseSheetOpen}
        selectedIds={
          selectedDay?.exercises.map(exercise => exercise.exerciseId).filter(exerciseId => exerciseId !== undefined) ??
          []
        }
        onClose={() => setIsExerciseSheetOpen(false)}
        onSelect={addExercise}
      />

      <PlanBuilder.ExerciseDetailsSheet
        exercise={detailsExerciseIndex === null ? undefined : selectedDay?.exercises[detailsExerciseIndex]}
        onClose={() => setDetailsExerciseIndex(null)}
        onSave={patch => detailsExerciseIndex !== null && updateExercise(selectedDayIndex, detailsExerciseIndex, patch)}
        onRemove={() => detailsExerciseIndex !== null && removeExercise(selectedDayIndex, detailsExerciseIndex)}
      />
    </View>
  )
}
