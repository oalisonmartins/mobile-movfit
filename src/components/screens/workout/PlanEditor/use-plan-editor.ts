import { secondsToMinutes } from "date-fns"
import { useState } from "react"
import { toast } from "sonner-native"
import { DEFAULT_SET_TYPE_ID } from "@/constants/set-types"
import {
  DEFAULT_REPS_RANGE_BY_EXPERIENCE,
  MAX_SUGGESTED_SESSION_MINUTES,
} from "@/constants/workout-templates"
import type { WorkoutPlanMode } from "@/enums/workout"
import { useWorkoutSetTypes } from "@/hooks/queries/workout/use-workout-set-types"
import { useSetTypeOptions } from "@/hooks/use-set-type-options"
import { useUnitSystem } from "@/hooks/use-unit-system"
import type { Exercise } from "@/types/exercise"
import type { SetTypeOption } from "@/types/set-type"
import type { DayDraft } from "@/types/workout-draft"
import { moveItem } from "@/utils/move-item"
import { parseInteger } from "@/utils/numbers/parse-integer"
import { buildWorkoutPlanInput } from "@/utils/workouts/build-workout-plan-input"
import { createExerciseDraftFromCatalog } from "@/utils/workouts/create-exercise-draft-from-catalog"
import { getSetLabels } from "@/utils/workouts/sessions/get-set-labels"
import { hasSystemSetTypes } from "@/utils/workouts/set-types/has-system-set-types"
import { validateWorkoutPlanDraft } from "@/utils/workouts/validate-workout-plan-draft"
import type { Props, SetTypeEditor, UpdateExerciseParams } from "./types"

type Params = Pick<
  Props,
  "initialName" | "initialDays" | "initialMode" | "preference" | "onSubmit"
>

export const usePlanEditor = ({
  initialName,
  initialDays,
  initialMode,
  preference,
  onSubmit,
}: Params) => {
  const [name, setName] = useState(initialName)
  const [mode, setMode] = useState<WorkoutPlanMode>(initialMode)
  const [days, setDays] = useState<DayDraft[]>(initialDays)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [selectedDayIndex, setSelectedDayIndex] = useState(0)
  const [isExerciseSheetOpen, setIsExerciseSheetOpen] = useState(false)
  const [expandedExerciseKeys, setExpandedExerciseKeys] = useState<string[]>([])
  const [setTypeEditor, setSetTypeEditor] = useState<SetTypeEditor | null>(null)
  const setTypeOptions = useSetTypeOptions()
  const workoutSetTypes = useWorkoutSetTypes()
  const { unitSystem } = useUnitSystem()

  const maxMinutes = secondsToMinutes(preference.availableTimePerDayInSeconds)
  const maxDays = preference.availableDaysPerWeek
  const selectedDay = days[selectedDayIndex]
  const editedExercise = setTypeEditor
    ? selectedDay?.exercises[setTypeEditor.exerciseIndex]
    : undefined
  const editedSetTypeId = setTypeEditor
    ? editedExercise?.setTypeIds[setTypeEditor.setIndex]
    : undefined
  const editedSetLabel =
    editedExercise && setTypeEditor
      ? (getSetLabels(
          editedExercise.setTypeIds.map(typeId => ({ typeId })),
          setTypeOptions,
        )[setTypeEditor.setIndex] ?? "")
      : ""
  const invalidDayIndexes = days
    .map((_, dayIndex) => dayIndex)
    .filter(dayIndex =>
      Object.keys(errors).some(key => key.startsWith(`${dayIndex}.`)),
    )
  const selectedExerciseIds =
    selectedDay?.exercises
      .map(exercise => exercise.exerciseId)
      .filter(exerciseId => exerciseId !== undefined) ?? []

  const updateDay = (dayIndex: number, patch: Partial<DayDraft>) =>
    setDays(currentDays =>
      currentDays.map((day, currentIndex) =>
        currentIndex === dayIndex ? { ...day, ...patch } : day,
      ),
    )

  const updateExercise = ({
    dayIndex,
    exerciseIndex,
    patch,
  }: UpdateExerciseParams) =>
    setDays(currentDays =>
      currentDays.map((day, currentIndex) =>
        currentIndex === dayIndex
          ? {
              ...day,
              exercises: day.exercises.map((exercise, currentExerciseIndex) =>
                currentExerciseIndex === exerciseIndex
                  ? { ...exercise, ...patch }
                  : exercise,
              ),
            }
          : day,
      ),
    )

  const toggleTraining = (dayIndex: number, isTraining: boolean) => {
    const day = days[dayIndex]

    updateDay(dayIndex, {
      isRest: !isTraining,
      minutes:
        isTraining && parseInteger(day.minutes) === 0
          ? String(Math.min(MAX_SUGGESTED_SESSION_MINUTES, maxMinutes))
          : day.minutes,
    })
  }

  const moveExercise = (dayIndex: number, from: number, to: number) => {
    updateDay(dayIndex, {
      exercises: moveItem({ items: days[dayIndex].exercises, from, to }),
    })
  }

  const removeExercise = (dayIndex: number, exerciseIndex: number) => {
    updateDay(dayIndex, {
      exercises: days[dayIndex].exercises.filter(
        (_, currentIndex) => currentIndex !== exerciseIndex,
      ),
    })
  }

  const addExercise = (exercise: Exercise) => {
    if (!selectedDay) return

    const exerciseDraft = createExerciseDraftFromCatalog(
      exercise,
      DEFAULT_REPS_RANGE_BY_EXPERIENCE[preference.experienceLevel],
      unitSystem,
    )

    updateDay(selectedDayIndex, {
      exercises: [...selectedDay.exercises, exerciseDraft],
    })
    setExpandedExerciseKeys(currentKeys => [...currentKeys, exerciseDraft.key])
  }

  const changeMode = (nextMode: WorkoutPlanMode) => {
    setMode(nextMode)
    setSetTypeEditor(null)

    if (nextMode === "BASIC") {
      setDays(currentDays =>
        currentDays.map(day => ({
          ...day,
          exercises: day.exercises.map(exercise => ({
            ...exercise,
            setTypeIds: exercise.setTypeIds.map(() => DEFAULT_SET_TYPE_ID),
          })),
        })),
      )
    }
  }

  const toggleExpanded = (exerciseKey: string) =>
    setExpandedExerciseKeys(currentKeys =>
      currentKeys.includes(exerciseKey)
        ? currentKeys.filter(currentKey => currentKey !== exerciseKey)
        : [...currentKeys, exerciseKey],
    )

  const selectSetType = (typeId: string) => {
    if (setTypeEditor && editedExercise) {
      updateExercise({
        dayIndex: selectedDayIndex,
        exerciseIndex: setTypeEditor.exerciseIndex,
        patch: {
          setTypeIds: editedExercise.setTypeIds.map(
            (currentTypeId, setIndex) =>
              setIndex === setTypeEditor.setIndex ? typeId : currentTypeId,
          ),
        },
      })
    }

    setSetTypeEditor(null)
  }

  const resetRemovedSetType = (option: SetTypeOption) =>
    setDays(currentDays =>
      currentDays.map(day => ({
        ...day,
        exercises: day.exercises.map(exercise => ({
          ...exercise,
          setTypeIds: exercise.setTypeIds.map(typeId =>
            typeId === option.id ? DEFAULT_SET_TYPE_ID : typeId,
          ),
        })),
      })),
    )

  const loadWorkoutSetTypes = async () => {
    if (workoutSetTypes.data && hasSystemSetTypes(workoutSetTypes.data))
      return workoutSetTypes.data

    const { data } = await workoutSetTypes.refetch()

    return data && hasSystemSetTypes(data) ? data : undefined
  }

  const submit = async () => {
    const nextErrors = validateWorkoutPlanDraft({
      name,
      days,
      maxDays,
      maxMinutes,
    })

    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      toast.error("Revise os campos destacados")
      return
    }

    const loadedWorkoutSetTypes = await loadWorkoutSetTypes()

    if (!loadedWorkoutSetTypes) {
      toast.error("Não foi possível carregar os tipos de série. Tente de novo.")
      return
    }

    onSubmit({
      input: buildWorkoutPlanInput({
        name,
        mode,
        days,
        workoutSetTypes: loadedWorkoutSetTypes,
      }),
      days,
    })
  }

  return {
    name,
    setName,
    mode,
    changeMode,
    days,
    errors,
    maxDays,
    maxMinutes,
    selectedDay,
    selectedDayIndex,
    setSelectedDayIndex,
    invalidDayIndexes,
    selectedExerciseIds,
    isExerciseSheetOpen,
    setIsExerciseSheetOpen,
    expandedExerciseKeys,
    setTypeEditor,
    setSetTypeEditor,
    editedExercise,
    editedSetTypeId,
    editedSetLabel,
    updateDay,
    updateExercise,
    toggleTraining,
    moveExercise,
    removeExercise,
    addExercise,
    toggleExpanded,
    selectSetType,
    resetRemovedSetType,
    submit,
  }
}
