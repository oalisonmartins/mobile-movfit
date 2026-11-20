import { router } from "expo-router"
import {
  ClipboardList,
  Dumbbell,
  History,
  Moon,
  PencilLine,
  Play,
  Plus,
  RotateCcw,
  SlidersHorizontal,
} from "lucide-react-native"
import { useState } from "react"
import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { AppTopbar } from "@/components/common/AppTopbar"
import { Button } from "@/components/common/Button"
import { ExerciseListItem } from "@/components/common/ExerciseListItem"
import {
  EmptyState,
  ErrorState,
  ScreenSkeleton,
} from "@/components/common/Feedback"
import { ListRow, PageHeader, Screen } from "@/components/common/Layout"
import { Panel } from "@/components/common/Panel"
import { SessionHistoryItem } from "@/components/common/SessionHistoryItem"
import { Text } from "@/components/common/Text"
import { StreakCard } from "@/components/screens/StreakCard"
import { WeekStrip } from "@/components/screens/workout/WeekStrip"
import { WEEK_DAY_LABELS, WEEK_DAY_SHORT_LABELS } from "@/constants/labels"
import { WEEK_DAYS, type WeekDay } from "@/enums/workout"
import { useActiveWorkoutPlan } from "@/hooks/queries/workout/use-active-workout-plan"
import { useWorkoutPlanDays } from "@/hooks/queries/workout/use-workout-plan-days"
import { useWorkoutHistory } from "@/hooks/use-workout-history"
import { useWorkoutStreak } from "@/hooks/use-workout-streak"
import { useWorkoutSessionStore } from "@/stores/workout"
import { describeWorkoutDay } from "@/utils/workouts/describe-workout-day"
import { findWorkoutDay } from "@/utils/workouts/find-workout-day"
import { getTodayWeekDay } from "@/utils/workouts/get-today-week-day"

const HISTORY_PREVIEW_LIMIT = 3

export const WorkoutScreen = () => {
  const {
    theme: { colors, spacing },
  } = useUnistyles()
  const plan = useActiveWorkoutPlan()
  const planDays = useWorkoutPlanDays(plan.data?.id ?? "")
  const history = useWorkoutHistory()
  const streak = useWorkoutStreak()
  const activeSession = useWorkoutSessionStore(state => state.session)
  const today = getTodayWeekDay()
  const [selected, setSelected] = useState<WeekDay>(today)

  const refetch = () => {
    plan.refetch()
    planDays.refetch()
  }
  const refreshing = plan.isRefetching || planDays.isRefetching

  // `planDays` só é habilitada depois que o plano ativo chega, por isso `isLoading` em vez de `isPending`.
  if (plan.isLoading || planDays.isLoading) {
    return (
      <Screen header={<AppTopbar />}>
        <ScreenSkeleton cards={3} />
      </Screen>
    )
  }

  if (plan.isError || planDays.isError) {
    return (
      <Screen
        header={<AppTopbar />}
        onRefresh={refetch}
        refreshing={refreshing}
      >
        <ErrorState
          message={(plan.error ?? planDays.error)?.message}
          onRetry={refetch}
        />
      </Screen>
    )
  }

  if (!plan.data) {
    return (
      <Screen
        header={<AppTopbar />}
        onRefresh={refetch}
        refreshing={refreshing}
      >
        <PageHeader title="Treino" />
        <EmptyState
          icon={Dumbbell}
          title="Você ainda não tem um plano de treino"
          description="Montamos a semana inteira a partir do seu nível, foco muscular e dias disponíveis."
          actionLabel="Gerar meu plano de treino"
          onAction={() => router.navigate("/workout/new")}
        />
        <Panel.Root>
          <View>
            <ListRow
              isFirst
              icon={ClipboardList}
              label="Meus planos de treino"
              onPress={() => router.navigate("/workout/plans")}
            />
          </View>
        </Panel.Root>
      </Screen>
    )
  }

  const activePlan = plan.data
  const activePlanDays = planDays.data ?? []
  const selectedDay = findWorkoutDay(activePlanDays, selected)
  const isTraining = !!selectedDay && !selectedDay.isRest
  const isSelectedToday = selected === today
  const trainingDaysCount = activePlanDays.filter(
    workoutDay => !workoutDay.isRest,
  ).length

  const activeSets =
    activeSession?.exercises.flatMap(exercise => exercise.sets) ?? []
  const activeTotalSets = activeSets.length
  const activeCompletedSets = activeSets.filter(
    workoutSet => workoutSet.completedAt !== null,
  ).length

  const startWorkout = (workoutDayId: string) =>
    router.navigate({
      pathname: "/workout/execute",
      params: { day: workoutDayId },
    })

  return (
    <Screen header={<AppTopbar />} onRefresh={refetch} refreshing={refreshing}>
      <PageHeader
        title={activePlan.name || "Meu treino"}
        subtitle={`${trainingDaysCount} ${trainingDaysCount === 1 ? "treino" : "treinos"} por semana`}
      />

      {activeSession ? (
        <Panel.Root tone="featured">
          <View style={{ gap: spacing[1] }}>
            <Text variant="overline" color={colors.panel.featured.accent}>
              Treino em andamento
            </Text>
            <Text variant="panelTitle" color={colors.panel.featured.title}>
              {activeSession.name}
            </Text>
            <Text variant="sm" color={colors.panel.featured.text}>
              {activeCompletedSets} de {activeTotalSets} séries concluídas
            </Text>
          </View>
          <Button
            label="Continuar treino"
            icon={RotateCcw}
            fullWidth
            onPress={() => startWorkout(activeSession.workoutDayId)}
          />
        </Panel.Root>
      ) : null}

      <Panel.Root>
        <WeekStrip.Root>
          {WEEK_DAYS.map((weekDay, weekDayIndex) => {
            const workoutDay = findWorkoutDay(activePlanDays, weekDay)
            const isRest = !workoutDay || workoutDay.isRest

            return (
              <WeekStrip.Day
                key={weekDay}
                label={WEEK_DAY_SHORT_LABELS[weekDay]}
                accessibilityLabel={`${WEEK_DAY_LABELS[weekDay]}: ${isRest ? "descanso" : workoutDay?.name}`}
                isSelected={weekDay === selected}
                isToday={weekDay === today}
                isRest={isRest}
                isCompleted={streak.week[weekDayIndex] ?? false}
                onPress={() => setSelected(weekDay)}
              />
            )
          })}
        </WeekStrip.Root>

        <Panel.Header
          title={isTraining ? selectedDay.name : "Descanso"}
          description={
            isTraining
              ? `${isSelectedToday ? "Hoje" : WEEK_DAY_LABELS[selected]} · ${describeWorkoutDay(selectedDay)}`
              : isSelectedToday
                ? "Hoje"
                : WEEK_DAY_LABELS[selected]
          }
        />

        {isTraining ? (
          <>
            <View>
              {selectedDay.exercises
                .slice()
                .sort((first, second) => first.order - second.order)
                .map((exercise, exerciseIndex) => (
                  <ExerciseListItem
                    key={exercise.id}
                    exercise={exercise}
                    index={exerciseIndex}
                    first={exerciseIndex === 0}
                  />
                ))}
            </View>
            {activeSession ? null : (
              <Button
                label={
                  isSelectedToday
                    ? "Iniciar treino de hoje"
                    : "Iniciar este treino"
                }
                icon={Play}
                variant={isSelectedToday ? "primary" : "outline"}
                fullWidth
                onPress={() => startWorkout(selectedDay.id)}
              />
            )}
          </>
        ) : (
          <EmptyState
            variant="inline"
            icon={Moon}
            title="Seu corpo também treina quando recupera."
          />
        )}
      </Panel.Root>

      <StreakCard streak={streak} />

      <Panel.Root>
        <Panel.Header
          title="Histórico"
          action={
            history.length > HISTORY_PREVIEW_LIMIT ? (
              <Panel.Link
                accessibilityLabel="Ver histórico completo"
                onPress={() => router.navigate("/workout/history")}
              />
            ) : undefined
          }
        />
        {history.length === 0 ? (
          <EmptyState
            variant="inline"
            icon={History}
            title="Seus treinos concluídos vão aparecer aqui"
          />
        ) : (
          <View>
            {history
              .slice(0, HISTORY_PREVIEW_LIMIT)
              .map((session, sessionIndex) => (
                <SessionHistoryItem
                  key={session.id}
                  session={session}
                  isFirst={sessionIndex === 0}
                />
              ))}
          </View>
        )}
      </Panel.Root>

      <Panel.Root>
        <View>
          <ListRow
            isFirst
            icon={PencilLine}
            label="Editar plano atual"
            onPress={() => router.navigate("/workout/edit")}
          />
          <ListRow
            icon={ClipboardList}
            label="Meus planos de treino"
            onPress={() => router.navigate("/workout/plans")}
          />
          <ListRow
            icon={Plus}
            label="Gerar novo plano"
            onPress={() => router.navigate("/workout/new")}
          />
          <ListRow
            icon={SlidersHorizontal}
            label="Ajustar preferências de treino"
            onPress={() => router.navigate("/preferences")}
          />
        </View>
      </Panel.Root>
    </Screen>
  )
}

export default WorkoutScreen
