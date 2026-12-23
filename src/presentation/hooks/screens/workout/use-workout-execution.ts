import * as Haptics from "expo-haptics"
import { useKeepAwake } from "expo-keep-awake"
import { router, useLocalSearchParams } from "expo-router"
import { useEffect, useState } from "react"
import { notificationController } from "@/application/controllers/notification-controller"
import { workoutSessionController } from "@/application/controllers/workout-session-controller"
import { createSessionFromDay } from "@/application/helpers/workouts/sessions/create-session-from-day"
import { useGetActiveWorkoutPlan } from "@/application/hooks/data/workout/use-get-active-workout-plan"
import { useGetWorkoutPlanDays } from "@/application/hooks/data/workout/use-get-workout-plan-days"
import { useGetWorkoutSetTypes } from "@/application/hooks/data/workout/use-get-workout-set-types"
import { useUnitSystem } from "@/application/hooks/use-unit-system"
import { useWorkoutSession } from "@/application/stores/workout-session"
import { WORKOUT_EXECUTION_COPY } from "@/presentation/copies/screens/workout-execution"
import { toast } from "@/shared/lib/toast"

async function askNotificationPermission() {
  await Promise.allSettled([
    notificationController.requestNotificationPermission(),
  ])
}

export function useWorkoutExecution() {
  useKeepAwake()
  const { day: dayId } = useLocalSearchParams<{ day: string }>()
  const plan = useGetActiveWorkoutPlan()
  const planDays = useGetWorkoutPlanDays(plan.data?.id ?? "")
  const session = useWorkoutSession(({ state }) => {
    return state.session
  })
  const currentExerciseIndex = useWorkoutSession(({ state }) => {
    return state.currentExerciseIndex
  })
  const startSession = useWorkoutSession(({ actions }) => {
    return actions.startSession
  })
  const finishSession = useWorkoutSession(({ actions }) => {
    return actions.finishSession
  })
  const discardSession = useWorkoutSession(({ actions }) => {
    return actions.discardSession
  })
  const workoutSetTypes = useGetWorkoutSetTypes()
  const { unitSystem } = useUnitSystem()
  const isHydrated = !workoutSetTypes.isPending
  const [isLeaveOpen, setIsLeaveOpen] = useState(false)
  const [isFinishOpen, setIsFinishOpen] = useState(false)
  const [isLeaving, setIsLeaving] = useState(false)

  const workoutDay = planDays.data?.find(item => {
    return item.id === dayId
  })
  const canStart =
    !!plan.data &&
    !!workoutDay &&
    !workoutDay.isRest &&
    workoutDay.exercises.length > 0

  useEffect(() => {
    if (
      isLeaving ||
      !isHydrated ||
      session ||
      !plan.data ||
      !workoutDay ||
      !canStart
    ) {
      return
    }

    startSession(
      createSessionFromDay({
        workoutPlanId: plan.data.id,
        workoutDay,
        workoutSetTypes: workoutSetTypes.data ?? [],
        unitSystem,
      }),
    )
    askNotificationPermission()
  }, [
    isLeaving,
    isHydrated,
    session,
    plan.data,
    workoutDay,
    canStart,
    startSession,
    workoutSetTypes.data,
    unitSystem,
  ])

  const isLoading =
    isLeaving ||
    !isHydrated ||
    (!session && (plan.isLoading || planDays.isLoading || canStart))
  const sets =
    session?.exercises.flatMap(exercise => {
      return exercise.sets
    }) ?? []
  const completedSetsCount = sets.filter(workoutSet => {
    return workoutSet.completedAt !== null
  }).length
  const exerciseIndex = session
    ? Math.min(currentExerciseIndex, session.exercises.length - 1)
    : 0

  function finish() {
    setIsFinishOpen(false)

    if (completedSetsCount === 0) {
      toast.error(WORKOUT_EXECUTION_COPY.needOneSet)
      return
    }

    setIsLeaving(true)

    const completedSession = finishSession()

    if (!completedSession) {
      return
    }

    void workoutSessionController.saveCompletedWorkoutSession(completedSession)
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)
    router.replace({
      pathname: "/workout/session/[id]",
      params: { id: completedSession.id, isNew: "true" },
    })
  }

  function requestFinish() {
    if (completedSetsCount === 0) {
      finish()
      return
    }

    setIsFinishOpen(true)
  }

  function leave() {
    setIsLeaveOpen(false)
    router.back()
  }

  function discard() {
    setIsLeaving(true)
    discardSession()
    setIsLeaveOpen(false)
    router.back()
  }

  return {
    isLoading,
    errorMessage: plan.isError ? plan.error.message : null,
    onRetry: () => {
      return plan.refetch()
    },
    onBack: router.back,
    session: session && session.exercises.length > 0 ? session : null,
    exerciseKey: session?.exercises[exerciseIndex]?.workoutExerciseId ?? "",
    onLeave: () => {
      setIsLeaveOpen(true)
    },
    onFinish: requestFinish,
    finishSheet: {
      isVisible: isFinishOpen,
      onClose: () => {
        setIsFinishOpen(false)
      },
      onConfirm: finish,
    },
    leaveSheet: {
      isVisible: isLeaveOpen,
      onClose: () => {
        setIsLeaveOpen(false)
      },
      onConfirm: leave,
      onDiscard: discard,
    },
  }
}

export type UseWorkoutExecutionReturn = ReturnType<typeof useWorkoutExecution>
