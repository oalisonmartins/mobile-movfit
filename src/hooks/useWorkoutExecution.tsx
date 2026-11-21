import * as Haptics from "expo-haptics"
import { useKeepAwake } from "expo-keep-awake"
import { router, useLocalSearchParams } from "expo-router"
import { useEffect, useState } from "react"
import { toast } from "sonner-native"
import { WORKOUT_EXECUTION_COPY } from "@/copies/screens/workout-execution"
import { useActiveWorkoutPlan } from "@/hooks/queries/workout/use-active-workout-plan"
import { useWorkoutPlanDays } from "@/hooks/queries/workout/use-workout-plan-days"
import { useWorkoutSetTypes } from "@/hooks/queries/workout/use-workout-set-types"
import { useUnitSystem } from "@/hooks/use-unit-system"
import { useSessionHydrated, useWorkoutSessionStore } from "@/stores/workout"
import { requestNotificationPermission } from "@/utils/notifications/request-notification-permission"
import { createSessionFromDay } from "@/utils/workouts/sessions/create-session-from-day"

const askNotificationPermission = async () => {
  await Promise.allSettled([requestNotificationPermission()])
}

const useWorkoutExecution = () => {
  useKeepAwake()
  const { day: dayId } = useLocalSearchParams<{ day: string }>()
  const plan = useActiveWorkoutPlan()
  const planDays = useWorkoutPlanDays(plan.data?.id ?? "")
  const session = useWorkoutSessionStore(state => state.session)
  const currentExerciseIndex = useWorkoutSessionStore(
    state => state.currentExerciseIndex,
  )
  const startSession = useWorkoutSessionStore(state => state.start)
  const finishSession = useWorkoutSessionStore(state => state.finish)
  const discardSession = useWorkoutSessionStore(state => state.discard)
  const isSessionHydrated = useSessionHydrated()
  const workoutSetTypes = useWorkoutSetTypes()
  const { unitSystem } = useUnitSystem()
  const isHydrated = isSessionHydrated && !workoutSetTypes.isPending
  const [isLeaveOpen, setIsLeaveOpen] = useState(false)
  const [isFinishOpen, setIsFinishOpen] = useState(false)
  const [isLeaving, setIsLeaving] = useState(false)

  const workoutDay = planDays.data?.find(item => item.id === dayId)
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
    )
      return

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
  const sets = session?.exercises.flatMap(exercise => exercise.sets) ?? []
  const completedSetsCount = sets.filter(
    workoutSet => workoutSet.completedAt !== null,
  ).length
  const exerciseIndex = session
    ? Math.min(currentExerciseIndex, session.exercises.length - 1)
    : 0

  const finish = () => {
    setIsFinishOpen(false)

    if (completedSetsCount === 0) {
      toast.error(WORKOUT_EXECUTION_COPY.needOneSet)
      return
    }

    setIsLeaving(true)

    const completedSession = finishSession()

    if (!completedSession) return

    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)
    router.replace({
      pathname: "/workout/session/[id]",
      params: { id: completedSession.id, isNew: "true" },
    })
  }

  const requestFinish = () => {
    if (completedSetsCount === 0) {
      finish()
      return
    }

    setIsFinishOpen(true)
  }

  const leave = () => {
    setIsLeaveOpen(false)
    router.back()
  }

  const discard = () => {
    setIsLeaving(true)
    discardSession()
    setIsLeaveOpen(false)
    router.back()
  }

  return {
    isLoading,
    errorMessage: plan.isError ? plan.error.message : null,
    onRetry: () => plan.refetch(),
    onBack: router.back,
    session: session && session.exercises.length > 0 ? session : null,
    exerciseKey: session?.exercises[exerciseIndex]?.workoutExerciseId ?? "",
    onLeave: () => setIsLeaveOpen(true),
    onFinish: requestFinish,
    finishSheet: {
      visible: isFinishOpen,
      completedSetsCount,
      pendingSetsCount: sets.length - completedSetsCount,
      onClose: () => setIsFinishOpen(false),
      onConfirm: finish,
    },
    leaveSheet: {
      visible: isLeaveOpen,
      onClose: () => setIsLeaveOpen(false),
      onConfirm: leave,
      onDiscard: discard,
    },
  }
}

export type WorkoutExecutionState = ReturnType<typeof useWorkoutExecution>

export default useWorkoutExecution
