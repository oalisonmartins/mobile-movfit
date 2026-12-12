import * as Haptics from "expo-haptics"
import { useKeepAwake } from "expo-keep-awake"
import { router, useLocalSearchParams } from "expo-router"
import { useEffect, useState } from "react"
import { SaveCompletedWorkoutSessionService } from "@/infrastructure/http/services/workout-session/save-completed-workout-session-service"
import { toast } from "@/infrastructure/lib/toast"
import { WORKOUT_EXECUTION_COPY } from "@/presentation/copies/screens/workout-execution"
import { useActiveWorkoutPlan } from "@/presentation/hooks/data/workout/use-active-workout-plan"
import { useWorkoutPlanDays } from "@/presentation/hooks/data/workout/use-workout-plan-days"
import { useWorkoutSetTypes } from "@/presentation/hooks/data/workout/use-workout-set-types"
import { useUnitSystem } from "@/presentation/hooks/use-unit-system"
import { useWorkoutSession } from "@/presentation/stores/workout-session"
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
  const session = useWorkoutSession(({ state }) => state.session)
  const currentExerciseIndex = useWorkoutSession(
    ({ state }) => state.currentExerciseIndex,
  )
  const startSession = useWorkoutSession(({ actions }) => actions.startSession)
  const finishSession = useWorkoutSession(
    ({ actions }) => actions.finishSession,
  )
  const discardSession = useWorkoutSession(
    ({ actions }) => actions.discardSession,
  )
  const workoutSetTypes = useWorkoutSetTypes()
  const { unitSystem } = useUnitSystem()
  const isHydrated = !workoutSetTypes.isPending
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

    void new SaveCompletedWorkoutSessionService().execute(completedSession)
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
      isVisible: isFinishOpen,
      onClose: () => setIsFinishOpen(false),
      onConfirm: finish,
    },
    leaveSheet: {
      isVisible: isLeaveOpen,
      onClose: () => setIsLeaveOpen(false),
      onConfirm: leave,
      onDiscard: discard,
    },
  }
}

export type WorkoutExecutionState = ReturnType<typeof useWorkoutExecution>

export default useWorkoutExecution
