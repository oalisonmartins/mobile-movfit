import { secondsToMinutes } from "date-fns"
import { router, useLocalSearchParams } from "expo-router"
import { useEffect, useState } from "react"
import {
  buildUpdateWorkoutPlanInput,
  buildWorkoutPlanInput,
  countWorkingSets,
  DEFAULT_SET_TYPE_ID,
  hasSystemSetTypes,
  MAX_SUGGESTED_SESSION_MINUTES,
  WORKOUT_PLAN_MODES,
  type WorkoutPlanMode,
} from "@/application/adapters/workout"
import { createDraftDaysFromPlan } from "@/application/helpers/workouts/create-draft-days-from-plan"
import { useCreateWorkoutPlan } from "@/application/hooks/data/workout/use-create-workout-plan"
import { useGetWorkoutPlan } from "@/application/hooks/data/workout/use-get-workout-plan"
import { useGetWorkoutPlanDays } from "@/application/hooks/data/workout/use-get-workout-plan-days"
import { useGetWorkoutPreference } from "@/application/hooks/data/workout/use-get-workout-preference"
import { useGetWorkoutSetTypes } from "@/application/hooks/data/workout/use-get-workout-set-types"
import { useUpdateWorkoutPlan } from "@/application/hooks/data/workout/use-update-workout-plan"
import { useUnitSystem } from "@/application/hooks/use-unit-system"
import { refetchEnabledQueries } from "@/application/lib/query/refetch-enabled-queries"
import { WORKOUT_PLAN_EDITOR_COPY } from "@/presentation/copies/screens/workout-plan-editor"
import { toDraftWorkoutPlanSnapshot } from "@/presentation/helpers/to-draft-workout-plan-snapshot"
import { validateWorkoutPlanDraft } from "@/presentation/helpers/workouts/validate-workout-plan-draft"
import { useGuideAutoOpen } from "@/presentation/hooks/use-guide-auto-open"
import { useDraftWorkoutPlan } from "@/presentation/stores/draft-workout-plan"
import { getWeekDayLetters } from "@/shared/components/week-day-picker"
import { WEEK_DAY_SHORT_LABELS } from "@/shared/constants/week-day-labels"
import { WEEK_DAYS, type WeekDay } from "@/shared/enums/week-day"
import { parseInteger } from "@/shared/helpers/numbers/parse-integer"
import { toast } from "@/shared/lib/toast"

export function useWorkoutPlanEditor() {
  const { planId = "" } = useLocalSearchParams<{ planId?: string }>()
  const isEditing = planId.length > 0
  const preference = useGetWorkoutPreference()
  const plan = useGetWorkoutPlan(planId)
  const planDays = useGetWorkoutPlanDays(planId)
  const workoutSetTypes = useGetWorkoutSetTypes()
  const createPlan = useCreateWorkoutPlan()
  const updatePlan = useUpdateWorkoutPlan()
  const { unitSystem } = useUnitSystem()
  const {
    state: draft,
    actions: {
      startDraftWorkoutPlan: startDraft,
      updateWorkoutDay,
      setMode,
      setName,
      resetDraftWorkoutPlan,
    },
  } = useDraftWorkoutPlan()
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
    if (!isReady || isDraftForThisPlan || !preference.data) {
      return
    }

    if (isEditing && plan.data && planDays.data) {
      startDraft({
        planId,
        name: plan.data.name,
        mode: plan.data.mode,
        days: createDraftDaysFromPlan(
          planDays.data,
          workoutSetTypes.data ?? [],
          unitSystem,
        ),
      })
      return
    }

    startDraft({
      planId: null,
      name: WORKOUT_PLAN_EDITOR_COPY.defaultName,
      mode:
        preference.data.experienceLevel === "BEGINNER" ? "BASIC" : "ADVANCED",
      days: WEEK_DAYS.map(weekDay => {
        return {
          weekDay,
          isRest: true,
          name: "",
          minutes: "0",
          exercises: [],
        }
      }),
    })
  }, [
    isReady,
    isDraftForThisPlan,
    isEditing,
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
  const workoutWeekDays = draft.days
    .filter(day => {
      return !day.isRest
    })
    .map(day => {
      return day.weekDay
    })
  const lettersByWeekDay = getWeekDayLetters(workoutWeekDays)

  function toggleDay(weekDay: WeekDay) {
    const day = draft.days.find(currentDay => {
      return currentDay.weekDay === weekDay
    })

    if (!day) {
      return
    }

    if (!day.isRest) {
      updateWorkoutDay(weekDay, { isRest: true })
      return
    }

    const nextLetter =
      getWeekDayLetters([...workoutWeekDays, weekDay]).get(weekDay) ?? ""

    updateWorkoutDay(weekDay, {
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

  function changeMode(mode: WorkoutPlanMode) {
    setMode(mode)

    if (mode !== "BASIC") {
      return
    }

    for (const day of draft.days) {
      updateWorkoutDay(day.weekDay, {
        exercises: day.exercises.map(exercise => {
          return {
            ...exercise,
            setTypeIds: exercise.setTypeIds.map(() => {
              return DEFAULT_SET_TYPE_ID
            }),
          }
        }),
      })
    }
  }

  async function loadWorkoutSetTypes() {
    if (workoutSetTypes.data && hasSystemSetTypes(workoutSetTypes.data)) {
      return workoutSetTypes.data
    }

    const { data } = await workoutSetTypes.refetch()

    return data && hasSystemSetTypes(data) ? data : undefined
  }

  function finish(message: string) {
    toast.success(message)
    resetDraftWorkoutPlan()
    router.dismissTo("/workout-plan")
  }

  async function submit() {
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
    function onError(error: Error) {
      return toast.error(error.message)
    }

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
        {
          onSuccess: () => {
            finish(WORKOUT_PLAN_EDITOR_COPY.updated)
          },
          onError,
        },
      )
      return
    }

    createPlan.mutate(input, {
      onSuccess: () => {
        finish(WORKOUT_PLAN_EDITOR_COPY.created)
      },
      onError,
    })
  }

  function leave() {
    resetDraftWorkoutPlan()
    router.back()
  }

  const isDirty =
    draft.isStarted &&
    toDraftWorkoutPlanSnapshot(draft) !== draft.initialSnapshot
  const hasUnsavedGeneratedPlan =
    !isEditing &&
    draft.days.some(day => {
      return day.exercises.length > 0
    })

  function describeDayError(dayIndex: number) {
    return Object.entries(errors).find(([key]) => {
      return key.startsWith(`${dayIndex}.`)
    })?.[1]
  }

  return {
    title: isEditing
      ? WORKOUT_PLAN_EDITOR_COPY.editTitle
      : WORKOUT_PLAN_EDITOR_COPY.newTitle,
    isPending: !isDraftForThisPlan && !preference.isError && !plan.isError,
    errorMessage:
      (preference.error ?? plan.error ?? planDays.error)?.message ?? null,
    refresh: () => {
      return refetchEnabledQueries([preference, plan, planDays])
    },
    onCancel: () => {
      return isDirty || hasUnsavedGeneratedPlan
        ? setIsDiscardOpen(true)
        : leave()
    },
    onOpenGuide: guide.openGuide,
    name: {
      value: draft.name,
      error: errors.name,
      onChangeText: setName,
    },
    days: {
      hint: WORKOUT_PLAN_EDITOR_COPY.describeDaysHint(workoutWeekDays.length),
      error: errors.days,
      selectedWeekDays: workoutWeekDays,
      onToggle: toggleDay,
    },
    workouts: draft.days.flatMap((day, dayIndex) => {
      const letter = lettersByWeekDay.get(day.weekDay)

      if (day.isRest || !letter) {
        return []
      }

      const setsCount = day.exercises.reduce((total, exercise) => {
        return total + countWorkingSets(exercise.setTypeIds)
      }, 0)
      const meta = WORKOUT_PLAN_EDITOR_COPY.describeWorkoutMeta(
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
          accessibilityLabel: WORKOUT_PLAN_EDITOR_COPY.describeWorkoutLabel(
            letter,
            name,
            meta,
          ),
          onPress: () => {
            router.navigate({
              pathname: "/workout/editor/day/[weekDay]",
              params: { weekDay: day.weekDay },
            })
          },
        },
      ]
    }),
    mode: {
      options: WORKOUT_PLAN_MODES.map(mode => {
        return {
          value: mode,
          label: WORKOUT_PLAN_EDITOR_COPY.modes[mode],
        }
      }),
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
      isVisible: guide.isGuideOpen,
      onClose: guide.closeGuide,
    },
    discardSheet: {
      isVisible: isDiscardOpen,
      onClose: () => {
        setIsDiscardOpen(false)
      },
      onConfirm: () => {
        setIsDiscardOpen(false)
        leave()
      },
    },
  }
}

export type UseWorkoutPlanEditorReturn = ReturnType<typeof useWorkoutPlanEditor>
