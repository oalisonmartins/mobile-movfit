import { router, useLocalSearchParams } from "expo-router"
import { useState } from "react"
import { MUSCLE_LABELS } from "@/constants/labels"
import {
  MAX_REPS_IN_RESERVE,
  MAX_REST_IN_SECONDS,
  MAX_SETS,
  MIN_REPS_IN_RESERVE,
  MIN_REST_IN_SECONDS,
  MIN_SETS,
  REST_STEP_IN_SECONDS,
  WEIGHT_INCREMENT_INPUT,
} from "@/constants/plan-exercise"
import { DEFAULT_SET_TYPE_ID } from "@/constants/set-types"
import type { WeekDay } from "@/domain/enums/workout"
import type { SetTypeOption } from "@/domain/types/set-type"
import type { ExerciseDraft } from "@/domain/types/workout-draft"
import { WORKOUT_PLAN_EDITOR_COPY } from "@/presentation/copies/screens/workout-plan-editor"
import { useSetTypeOptions } from "@/presentation/hooks/use-set-type-options"
import { useUnitSystem } from "@/presentation/hooks/use-unit-system"
import { useDraftWorkoutPlan } from "@/presentation/stores/draft-workout-plan"
import { formatTimerFromSeconds } from "@/utils/dates/format-timer-from-seconds"
import { moveItem } from "@/utils/move-item"
import { formatDecimal } from "@/utils/numbers/format-decimal"
import { parseDecimal } from "@/utils/numbers/parse-decimal"
import { parseInteger } from "@/utils/numbers/parse-integer"
import { getSetLabels } from "@/utils/workouts/sessions/get-set-labels"

const { exercise: COPY } = WORKOUT_PLAN_EDITOR_COPY

type LoadType = "weighted" | "bodyweight"

const LOAD_TYPE_OPTIONS: { value: LoadType; label: string }[] = [
  { value: "weighted", label: COPY.weighted },
  { value: "bodyweight", label: COPY.bodyweight },
]

const createSetKeys = (setTypeIds: string[]) => {
  const occurrences = new Map<string, number>()

  return setTypeIds.map(typeId => {
    const occurrence = (occurrences.get(typeId) ?? 0) + 1

    occurrences.set(typeId, occurrence)

    return `${typeId}:${occurrence}`
  })
}

const usePlanExercise = () => {
  const { weekDay, exerciseKey } = useLocalSearchParams<{
    weekDay: WeekDay
    exerciseKey: string
  }>()
  const mode = useDraftWorkoutPlan(({ state }) => state.mode)
  const days = useDraftWorkoutPlan(({ state }) => state.days)
  const updateDay = useDraftWorkoutPlan(
    ({ actions }) => actions.updateWorkoutDay,
  )
  const updateExercise = useDraftWorkoutPlan(
    ({ actions }) => actions.updateExercise,
  )
  const removeExercise = useDraftWorkoutPlan(
    ({ actions }) => actions.removeExercise,
  )
  const setTypeOptions = useSetTypeOptions()
  const { unitSystem, units } = useUnitSystem()
  const [editingSetIndex, setEditingSetIndex] = useState<number | null>(null)
  const [isRemoveOpen, setIsRemoveOpen] = useState(false)
  const exercise = days
    .find(day => day.weekDay === weekDay)
    ?.exercises.find(current => current.key === exerciseKey)
  const setTypeIds = exercise?.setTypeIds ?? []
  const setLabels = getSetLabels(
    setTypeIds.map(typeId => ({ typeId })),
    setTypeOptions,
  )
  const setKeys = createSetKeys(setTypeIds)
  const weightIncrementInput = WEIGHT_INCREMENT_INPUT[unitSystem]
  const hasRepsError =
    !!exercise &&
    parseInteger(exercise.minReps) > parseInteger(exercise.maxReps)
  const loadTypeValue: LoadType = exercise?.isBodyweight
    ? "bodyweight"
    : "weighted"
  const editingLabel =
    editingSetIndex === null ? "" : (setLabels[editingSetIndex] ?? "")

  const update = (patch: Partial<ExerciseDraft>) => {
    if (!weekDay || !exerciseKey) return

    updateExercise({ weekDay, exerciseKey, patch })
  }

  const findOption = (typeId: string) =>
    setTypeOptions.find(option => option.id === typeId)

  const selectSetType = (typeId: string) => {
    if (editingSetIndex !== null)
      update({
        setTypeIds: setTypeIds.map((currentTypeId, setIndex) =>
          setIndex === editingSetIndex ? typeId : currentTypeId,
        ),
      })

    setEditingSetIndex(null)
  }

  const removeEditingSet = () => {
    if (editingSetIndex !== null)
      update({
        setTypeIds: setTypeIds.filter(
          (_, setIndex) => setIndex !== editingSetIndex,
        ),
      })

    setEditingSetIndex(null)
  }

  const resetRemovedSetType = (option: SetTypeOption) => {
    for (const day of days) {
      updateDay(day.weekDay, {
        exercises: day.exercises.map(current => ({
          ...current,
          setTypeIds: current.setTypeIds.map(typeId =>
            typeId === option.id ? DEFAULT_SET_TYPE_ID : typeId,
          ),
        })),
      })
    }
  }

  const confirmRemove = () => {
    setIsRemoveOpen(false)

    if (!weekDay || !exerciseKey) return

    router.back()
    removeExercise(weekDay, exerciseKey)
  }

  return {
    errorMessage: exercise ? null : COPY.missing,
    onBack: router.back,
    onRemove: () => setIsRemoveOpen(true),
    name: exercise?.name ?? "",
    meta: COPY.describeMeta(
      exercise?.primaryMuscle
        ? MUSCLE_LABELS[exercise.primaryMuscle]
        : COPY.wholeBody,
      (exercise?.isBodyweight ? COPY.bodyweight : COPY.weighted).toLowerCase(),
    ),
    loadType: {
      options: LOAD_TYPE_OPTIONS,
      value: loadTypeValue,
      onChange: (loadType: LoadType) =>
        update({ isBodyweight: loadType === "bodyweight" }),
    },
    isAdvanced: mode === "ADVANCED",
    sets: setTypeIds.map((typeId, setIndex) => {
      const option = findOption(typeId)
      const badgeLabel = setLabels[setIndex] ?? ""
      const label = option?.label ?? ""

      return {
        key: setKeys[setIndex] ?? typeId,
        index: setIndex,
        typeId,
        badgeLabel,
        label,
        detail: option?.category === "preparation" ? COPY.noProgression : null,
        accessibilityLabel: COPY.describeSetLabel(badgeLabel, label),
        reorderLabel: COPY.describeReorderSet(badgeLabel),
        isSortable: setTypeIds.length > 1,
        onPress: () => setEditingSetIndex(setIndex),
      }
    }),
    onReorderSets: (from: number, to: number) =>
      update({ setTypeIds: moveItem({ items: setTypeIds, from, to }) }),
    addSet: {
      isDisabled: setTypeIds.length >= MAX_SETS,
      onPress: () =>
        update({ setTypeIds: [...setTypeIds, DEFAULT_SET_TYPE_ID] }),
    },
    setsCount: {
      value: setTypeIds.length,
      min: MIN_SETS,
      max: MAX_SETS,
      onChange: (count: number) =>
        update({
          setTypeIds: Array.from({ length: count }, () => DEFAULT_SET_TYPE_ID),
        }),
    },
    reps: {
      hasError: hasRepsError,
      minimum: {
        value: exercise?.minReps ?? "",
        accessibilityLabel: COPY.minReps,
        onChangeText: (minReps: string) => update({ minReps }),
      },
      maximum: {
        value: exercise?.maxReps ?? "",
        accessibilityLabel: COPY.maxReps,
        onChangeText: (maxReps: string) => update({ maxReps }),
      },
    },
    repsInReserve: {
      value: parseInteger(exercise?.repsInReserve ?? "0"),
      min: MIN_REPS_IN_RESERVE,
      max: MAX_REPS_IN_RESERVE,
      onChange: (value: number) => update({ repsInReserve: String(value) }),
    },
    rest: {
      value: parseInteger(exercise?.rest ?? "0"),
      step: REST_STEP_IN_SECONDS,
      min: MIN_REST_IN_SECONDS,
      max: MAX_REST_IN_SECONDS,
      formatValue: formatTimerFromSeconds,
      onChange: (value: number) => update({ rest: String(value) }),
    },
    weightIncrement: {
      label: exercise?.isBodyweight
        ? COPY.ballastIncrement
        : COPY.weightIncrement,
      hint: COPY.describeWeightIncrementHint(exercise?.maxReps ?? ""),
      value: parseDecimal(exercise?.weightIncrement ?? "0"),
      step: weightIncrementInput.step,
      min: weightIncrementInput.min,
      max: weightIncrementInput.max,
      formatValue: (value: number) => `${formatDecimal(value)} ${units.weight}`,
      onChange: (value: number) =>
        update({ weightIncrement: formatDecimal(value) }),
    },
    setTypeSheet: {
      isVisible: editingSetIndex !== null,
      title: COPY.describeSetTypeTitle(editingLabel),
      description: exercise?.name ?? "",
      selectedId:
        editingSetIndex === null
          ? DEFAULT_SET_TYPE_ID
          : (setTypeIds[editingSetIndex] ?? DEFAULT_SET_TYPE_ID),
      canRemoveSet: setTypeIds.length > MIN_SETS,
      onClose: () => setEditingSetIndex(null),
      onSelect: selectSetType,
      onRemoveCustom: resetRemovedSetType,
      onRemoveSet: removeEditingSet,
    },
    removeSheet: {
      isVisible: isRemoveOpen,
      description: COPY.describeRemoveDescription(exercise?.name ?? ""),
      onClose: () => setIsRemoveOpen(false),
      onConfirm: confirmRemove,
    },
  }
}

export type PlanExerciseState = ReturnType<typeof usePlanExercise>

export default usePlanExercise
