import { secondsToMinutes } from "date-fns"
import { router, useLocalSearchParams } from "expo-router"
import { useEffect, useState } from "react"
import { toast } from "sonner-native"
import { getWeekDayLetters } from "@/components/common/WeekDayPicker"
import { WEEK_DAY_SHORT_LABELS } from "@/constants/labels"
import { DEFAULT_SET_TYPE_ID } from "@/constants/set-types"
import { MAX_SUGGESTED_SESSION_MINUTES } from "@/constants/workout-templates"
import { WORKOUT_PLAN_EDITOR_COPY } from "@/copies/screens/workout-plan-editor"
import {
  WEEK_DAYS,
  type WeekDay,
  WORKOUT_PLAN_MODES,
  type WorkoutPlanMode,
} from "@/enums/workout"
import { useCreateWorkoutPlan } from "@/hooks/mutations/workout/use-create-workout-plan"
import { useUpdateWorkoutPlan } from "@/hooks/mutations/workout/use-update-workout-plan"
import { useWorkoutPlan } from "@/hooks/queries/workout/use-workout-plan"
import { useWorkoutPlanDays } from "@/hooks/queries/workout/use-workout-plan-days"
import { useWorkoutPreference } from "@/hooks/queries/workout/use-workout-preference"
import { useWorkoutSetTypes } from "@/hooks/queries/workout/use-workout-set-types"
import { useGuideAutoOpen } from "@/hooks/use-guide-auto-open"
import { useUnitSystem } from "@/hooks/use-unit-system"
import {
  toDraftSnapshot,
  useWorkoutPlanDraftStore,
} from "@/stores/workout-plan-draft"
import { parseInteger } from "@/utils/numbers/parse-integer"
import { buildUpdateWorkoutPlanInput } from "@/utils/workouts/build-update-workout-plan-input"
import { buildWorkoutPlanInput } from "@/utils/workouts/build-workout-plan-input"
import { countWorkingSets } from "@/utils/workouts/count-working-sets"
import { createDayDraftsFromPlan } from "@/utils/workouts/create-day-drafts-from-plan"
import { hasSystemSetTypes } from "@/utils/workouts/set-types/has-system-set-types"
import { suggestWorkoutPlan } from "@/utils/workouts/suggest-workout-plan"
import { validateWorkoutPlanDraft } from "@/utils/workouts/validate-workout-plan-draft"

const useWorkoutPlanEditor = () => {
  const { planId = "", isBlank } = useLocalSearchParams<{
    planId?: string
    isBlank?: string
  }>()
  const isEditing = planId.length > 0
  const preference = useWorkoutPreference()
  const plan = useWorkoutPlan(planId)
  const planDays = useWorkoutPlanDays(planId)
  const workoutSetTypes = useWorkoutSetTypes()
  const createPlan = useCreateWorkoutPlan()
  const updatePlan = useUpdateWorkoutPlan()
  const { unitSystem } = useUnitSystem()
  const draft = useWorkoutPlanDraftStore()
  const startDraft = useWorkoutPlanDraftStore(state => state.start)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const guide = useGuideAutoOpen()
  const [isDiscardOpen, setIsDiscardOpen] = useState(false)

  const isReady =
    preference.isSuccess &&
    (!isEditing ||
      (plan.isSuccess && planDays.isSuccess && workoutSetTypes.isSuccess))
  const isDraftForThisPlan =
    draft.isStarted && draft.planId === (isEditing ? planId : null)

  useEffect(() => {
    if (!isReady || isDraftForThisPlan || !preference.data) return

    if (isEditing && plan.data && planDays.data) {
      startDraft({
        planId,
        name: plan.data.name,
        mode: plan.data.mode,
        days: createDayDraftsFromPlan(
          planDays.data,
          workoutSetTypes.data ?? [],
          unitSystem,
        ),
        isSuggested: false,
      })
      return
    }

    startDraft({
      planId: null,
      name: WORKOUT_PLAN_EDITOR_COPY.defaultName,
      mode:
        preference.data.experienceLevel === "BEGINNER" ? "BASIC" : "ADVANCED",
      days:
        isBlank === "true"
          ? WEEK_DAYS.map(weekDay => ({
              weekDay,
              isRest: true,
              name: "",
              minutes: "0",
              exercises: [],
            }))
          : suggestWorkoutPlan(preference.data, unitSystem),
      isSuggested: isBlank !== "true",
    })
  }, [
    isReady,
    isDraftForThisPlan,
    isEditing,
    isBlank,
    planId,
    plan.data,
    planDays.data,
    preference.data,
    workoutSetTypes.data,
    unitSystem,
    startDraft,
  ])

  const maxMinutes = preference.data
    ? secondsToMinutes(preference.data.availableTimePerDayInSeconds)
    : 0
  const maxDays = preference.data?.availableDaysPerWeek ?? 0
  const trainingWeekDays = draft.days
    .filter(day => !day.isRest)
    .map(day => day.weekDay)
  const lettersByWeekDay = getWeekDayLetters(trainingWeekDays)

  const toggleDay = (weekDay: WeekDay) => {
    const day = draft.days.find(currentDay => currentDay.weekDay === weekDay)

    if (!day) return

    if (!day.isRest) {
      draft.updateDay(weekDay, { isRest: true })
      return
    }

    const nextLetter =
      getWeekDayLetters([...trainingWeekDays, weekDay]).get(weekDay) ?? ""

    draft.updateDay(weekDay, {
      isRest: false,
      name:
        day.name.trim() ||
        WORKOUT_PLAN_EDITOR_COPY.describeDefaultDayName(nextLetter),
      minutes:
        parseInteger(day.minutes) === 0
          ? String(Math.min(MAX_SUGGESTED_SESSION_MINUTES, maxMinutes))
          : day.minutes,
    })
  }

  const changeMode = (mode: WorkoutPlanMode) => {
    draft.setMode(mode)

    if (mode !== "BASIC") return

    for (const day of draft.days) {
      draft.updateDay(day.weekDay, {
        exercises: day.exercises.map(exercise => ({
          ...exercise,
          setTypeIds: exercise.setTypeIds.map(() => DEFAULT_SET_TYPE_ID),
        })),
      })
    }
  }

  const loadWorkoutSetTypes = async () => {
    if (workoutSetTypes.data && hasSystemSetTypes(workoutSetTypes.data))
      return workoutSetTypes.data

    const { data } = await workoutSetTypes.refetch()

    return data && hasSystemSetTypes(data) ? data : undefined
  }

  const finish = (message: string) => {
    toast.success(message)
    draft.reset()
    router.dismissTo("/workout")
  }

  const submit = async () => {
    const nextErrors = validateWorkoutPlanDraft({
      name: draft.name,
      days: draft.days,
      maxDays,
      maxMinutes,
    })

    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      toast.error(WORKOUT_PLAN_EDITOR_COPY.reviewFields)
      return
    }

    const loadedWorkoutSetTypes = await loadWorkoutSetTypes()

    if (!loadedWorkoutSetTypes) {
      toast.error(WORKOUT_PLAN_EDITOR_COPY.setTypesError)
      return
    }

    const input = buildWorkoutPlanInput({
      name: draft.name,
      mode: draft.mode,
      days: draft.days,
      workoutSetTypes: loadedWorkoutSetTypes,
    })
    const onError = (error: Error) => toast.error(error.message)

    if (isEditing) {
      updatePlan.mutate(
        {
          workoutPlanId: planId,
          workoutPlan: buildUpdateWorkoutPlanInput({
            planWorkoutDays: planDays.data ?? [],
            input,
            days: draft.days,
          }),
        },
        { onSuccess: () => finish(WORKOUT_PLAN_EDITOR_COPY.updated), onError },
      )
      return
    }

    createPlan.mutate(input, {
      onSuccess: () => finish(WORKOUT_PLAN_EDITOR_COPY.created),
      onError,
    })
  }

  const leave = () => {
    draft.reset()
    router.back()
  }

  const isDirty =
    draft.isStarted && toDraftSnapshot(draft) !== draft.initialSnapshot

  const describeDayError = (dayIndex: number) =>
    Object.entries(errors).find(([key]) => key.startsWith(`${dayIndex}.`))?.[1]

  return {
    title: isEditing
      ? WORKOUT_PLAN_EDITOR_COPY.editTitle
      : WORKOUT_PLAN_EDITOR_COPY.newTitle,
    isPending: !isDraftForThisPlan && !preference.isError && !plan.isError,
    errorMessage:
      (preference.error ?? plan.error ?? planDays.error)?.message ?? null,
    refresh: () => {
      preference.refetch()
      plan.refetch()
      planDays.refetch()
    },
    onCancel: () => (isDirty ? setIsDiscardOpen(true) : leave()),
    onOpenGuide: guide.openGuide,
    isSuggested: draft.isSuggested,
    name: {
      value: draft.name,
      error: errors.name,
      onChangeText: draft.setName,
    },
    days: {
      hint: WORKOUT_PLAN_EDITOR_COPY.describeDaysHint(trainingWeekDays.length),
      error: errors.days,
      selectedWeekDays: trainingWeekDays,
      onToggle: toggleDay,
    },
    trainings: draft.days.flatMap((day, dayIndex) => {
      const letter = lettersByWeekDay.get(day.weekDay)

      if (day.isRest || !letter) return []

      const setsCount = day.exercises.reduce(
        (total, exercise) => total + countWorkingSets(exercise.setTypeIds),
        0,
      )
      const meta = WORKOUT_PLAN_EDITOR_COPY.describeTrainingMeta(
        WEEK_DAY_SHORT_LABELS[day.weekDay],
        day.exercises.length,
        setsCount,
      )
      const name =
        day.name.trim() ||
        WORKOUT_PLAN_EDITOR_COPY.describeDefaultDayName(letter)

      return [
        {
          key: day.weekDay,
          letter,
          name,
          meta,
          error: describeDayError(dayIndex),
          accessibilityLabel: WORKOUT_PLAN_EDITOR_COPY.describeTrainingLabel(
            letter,
            name,
            meta,
          ),
          onPress: () =>
            router.navigate({
              pathname: "/workout/editor/day/[weekDay]",
              params: { weekDay: day.weekDay },
            }),
        },
      ]
    }),
    mode: {
      options: WORKOUT_PLAN_MODES.map(mode => ({
        value: mode,
        label: WORKOUT_PLAN_EDITOR_COPY.modes[mode],
      })),
      value: draft.mode,
      hint: WORKOUT_PLAN_EDITOR_COPY.modeHint[draft.mode],
      onChange: changeMode,
    },
    submitLabel: isEditing
      ? WORKOUT_PLAN_EDITOR_COPY.submitEdit
      : WORKOUT_PLAN_EDITOR_COPY.submitNew,
    isSubmitting: createPlan.isPending || updatePlan.isPending,
    onSubmit: submit,
    guideSheet: {
      visible: guide.isGuideOpen,
      onClose: guide.closeGuide,
    },
    discardSheet: {
      visible: isDiscardOpen,
      onClose: () => setIsDiscardOpen(false),
      onConfirm: () => {
        setIsDiscardOpen(false)
        leave()
      },
    },
  }
}

export type WorkoutPlanEditorState = ReturnType<typeof useWorkoutPlanEditor>

export default useWorkoutPlanEditor
