import * as Haptics from "expo-haptics"
import { useKeepAwake } from "expo-keep-awake"
import { router, useLocalSearchParams } from "expo-router"
import { Flag } from "lucide-react-native"
import { useEffect, useState } from "react"
import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { toast } from "sonner-native"
import { ConfirmSheet } from "@/components/common/BottomSheet"
import { Button } from "@/components/common/Button"
import {
  EmptyState,
  ErrorState,
  ScreenSkeleton,
} from "@/components/common/Feedback"
import { BackHeader } from "@/components/common/Layout"
import { WorkoutSession } from "@/components/screens/workout/Session"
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

export const WorkoutSessionScreen = () => {
  useKeepAwake()
  const {
    theme: { colors, sizes },
  } = useUnistyles()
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
  const [isExitOpen, setIsExitOpen] = useState(false)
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

  if (
    isLeaving ||
    !isHydrated ||
    (!session && (plan.isLoading || planDays.isLoading || canStart))
  ) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.surface.background }}>
        <BackHeader title="Treino" onBack={() => router.back()} />
        <View style={{ padding: sizes.screen.paddingX }}>
          <ScreenSkeleton />
        </View>
      </View>
    )
  }

  if (!session || session.exercises.length === 0) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.surface.background }}>
        <BackHeader title="Treino" onBack={() => router.back()} />
        <View style={{ padding: sizes.screen.paddingX }}>
          {plan.isError ? (
            <ErrorState
              message={plan.error.message}
              onRetry={() => plan.refetch()}
            />
          ) : (
            <EmptyState
              icon={Flag}
              title="Treino não encontrado"
              description="Esse dia não tem exercícios no plano ativo."
            />
          )}
        </View>
      </View>
    )
  }

  const sets = session.exercises.flatMap(exercise => exercise.sets)
  const completedSetsCount = sets.filter(
    workoutSet => workoutSet.completedAt !== null,
  ).length
  const pendingSetsCount = sets.length - completedSetsCount

  const finish = () => {
    setIsFinishOpen(false)

    if (completedSetsCount === 0) {
      toast.error("Conclua ao menos uma série para salvar o treino")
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

  const exercise =
    session.exercises[
      Math.min(currentExerciseIndex, session.exercises.length - 1)
    ]

  return (
    <WorkoutSession.Root session={session}>
      <WorkoutSession.Header onBack={() => setIsExitOpen(true)} />

      <WorkoutSession.Content key={exercise.workoutExerciseId}>
        <WorkoutSession.Progress />
        <WorkoutSession.Demo />
        <WorkoutSession.ExerciseSummary />
        <WorkoutSession.Progression />
        <WorkoutSession.SetTable />
      </WorkoutSession.Content>

      <WorkoutSession.Footer onFinish={requestFinish} />
      <WorkoutSession.SetTypeSheet />
      <WorkoutSession.SetDetailsSheet />
      <WorkoutSession.ExerciseList onFinish={requestFinish} />
      <WorkoutSession.GuideSheet />

      <ConfirmSheet
        visible={isFinishOpen}
        onClose={() => setIsFinishOpen(false)}
        title="Concluir o treino agora?"
        description={
          pendingSetsCount > 0
            ? `${pendingSetsCount} ${pendingSetsCount === 1 ? "série ainda não foi concluída e não será salva" : "séries ainda não foram concluídas e não serão salvas"}.`
            : `Você registrou ${completedSetsCount === 1 ? "a série" : `as ${completedSetsCount} séries`} do treino. Depois de concluir, dá para ver o resumo e compartilhar.`
        }
        confirmLabel="Concluir treino"
        cancelLabel="Continuar treinando"
        onConfirm={finish}
      />

      <ConfirmSheet
        visible={isExitOpen}
        onClose={() => setIsExitOpen(false)}
        title="Sair do treino?"
        description="Seu progresso fica salvo e você pode continuar depois de onde parou."
        confirmLabel="Sair e continuar depois"
        onConfirm={() => {
          setIsExitOpen(false)
          router.back()
        }}
      >
        <Button
          label="Descartar treino"
          variant="ghost"
          onPress={() => {
            setIsLeaving(true)
            discardSession()
            setIsExitOpen(false)
            router.back()
          }}
        />
      </ConfirmSheet>
    </WorkoutSession.Root>
  )
}

export default WorkoutSessionScreen
