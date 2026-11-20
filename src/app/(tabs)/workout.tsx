import { router } from "expo-router"
import { ClipboardList, Dumbbell, History } from "lucide-react-native"
import { useState } from "react"
import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { AppTopbar } from "@/components/common/AppTopbar"
import {
  EmptyState,
  ErrorState,
  ScreenSkeleton,
} from "@/components/common/Feedback"
import { ListRow, PageHeader, Screen } from "@/components/common/Layout"
import { Panel } from "@/components/common/Panel"
import { PlanHeaderActions } from "@/components/common/PlanHeaderActions"
import { SessionHistoryItem } from "@/components/common/SessionHistoryItem"
import { Text } from "@/components/common/Text"
import { PlanActionsSheet } from "@/components/screens/workout/PlanActionsSheet"
import { StreakLine } from "@/components/screens/workout/StreakLine"
import { TrainingDayRow } from "@/components/screens/workout/TrainingDayRow"
import { WeekDayHero } from "@/components/screens/workout/WeekDayHero"
import { WeekTrail } from "@/components/screens/workout/WeekTrail"
import { WEEK_DAY_LABELS, WEEK_DAY_SHORT_LABELS } from "@/constants/labels"
import { WEEK_DAYS, type WeekDay } from "@/enums/workout"
import { useActiveWorkoutPlan } from "@/hooks/queries/workout/use-active-workout-plan"
import { useWorkoutPlanDays } from "@/hooks/queries/workout/use-workout-plan-days"
import { useWorkoutHistory } from "@/hooks/use-workout-history"
import { useWorkoutStreak } from "@/hooks/use-workout-streak"
import { useWorkoutSessionStore } from "@/stores/workout"
import type { WeekTrailStatus } from "@/types/training-volume"
import { buildWeekSplit } from "@/utils/workouts/build-week-split"
import { describeTrainingDay } from "@/utils/workouts/describe-training-day"
import { getTodayWeekDay } from "@/utils/workouts/get-today-week-day"
import { getWeekTrailStatus } from "@/utils/workouts/get-week-trail-status"

const HISTORY_PREVIEW_LIMIT = 3

const TRAIL_STATUS_LABELS: Record<WeekTrailStatus, string | null> = {
  done: "feito",
  today: "hoje",
  missed: "não feito",
  pending: null,
  rest: null,
}

export const WorkoutScreen = () => {
  const {
    theme: { colors },
  } = useUnistyles()
  const plan = useActiveWorkoutPlan()
  const planDays = useWorkoutPlanDays(plan.data?.id ?? "")
  const history = useWorkoutHistory()
  const streak = useWorkoutStreak()
  const activeSession = useWorkoutSessionStore(state => state.session)
  const today = getTodayWeekDay()
  const [selected, setSelected] = useState<WeekDay>(today)
  const [isActionsOpen, setIsActionsOpen] = useState(false)

  const refetch = () => {
    plan.refetch()
    planDays.refetch()
  }
  const refreshing = plan.isRefetching || planDays.isRefetching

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
  const weekSplit = buildWeekSplit(planDays.data ?? [])
  const todayIndex = WEEK_DAYS.indexOf(today)
  const trainingDays = weekSplit.days.filter(day => day.workoutDay !== null)
  const completedCount = streak.week.filter(Boolean).length
  const selectedIndex = WEEK_DAYS.indexOf(selected)
  const selectedDay = weekSplit.days[selectedIndex]

  const statuses = weekSplit.days.map((day, dayIndex) =>
    getWeekTrailStatus({
      isTraining: day.workoutDay !== null,
      isCompleted: streak.week[dayIndex] ?? false,
      dayIndex,
      todayIndex,
    }),
  )

  const nextDay = WEEK_DAYS.map(
    (_, offset) =>
      weekSplit.days[(selectedIndex + offset + 1) % WEEK_DAYS.length],
  ).find(day => day.workoutDay !== null)

  const describeTrailDay = (dayIndex: number) => {
    const day = weekSplit.days[dayIndex]
    const isToday = dayIndex === todayIndex
    const plannedLabel = day.workoutDay
      ? `treino ${day.letter}, ${day.workoutDay.name}`
      : "descanso"
    const statusLabel = TRAIL_STATUS_LABELS[statuses[dayIndex]]

    return [
      `${WEEK_DAY_LABELS[day.weekDay]}${isToday ? ", hoje" : ""}: ${plannedLabel}`,
      statusLabel && statusLabel !== "hoje" ? statusLabel : null,
    ]
      .filter(part => part !== null)
      .join(", ")
  }

  return (
    <Screen header={<AppTopbar />} onRefresh={refetch} refreshing={refreshing}>
      <PageHeader
        title={activePlan.name || "Meu treino"}
        subtitle={`${trainingDays.length} ${trainingDays.length === 1 ? "treino" : "treinos"} por semana`}
        trailing={
          <PlanHeaderActions
            editLabel="Editar plano"
            moreLabel="Mais opções do plano"
            onEdit={() => router.navigate("/workout/edit")}
            onMore={() => setIsActionsOpen(true)}
          />
        }
      />

      <Panel.Root>
        <Panel.Header
          title="Sua semana"
          action={
            <Text
              variant="captionStrong"
              color={colors.text.secondary}
              style={{ fontVariant: ["tabular-nums"] }}
            >
              {completedCount} de {trainingDays.length}{" "}
              {trainingDays.length === 1 ? "treino" : "treinos"}
            </Text>
          }
        />
        <WeekTrail.Root>
          {weekSplit.days.map((day, dayIndex) => (
            <WeekTrail.Day
              key={day.weekDay}
              label={WEEK_DAY_SHORT_LABELS[day.weekDay]}
              letter={day.letter}
              status={statuses[dayIndex]}
              isToday={dayIndex === todayIndex}
              isSelected={day.weekDay === selected}
              accessibilityLabel={describeTrailDay(dayIndex)}
              onPress={() => setSelected(day.weekDay)}
            />
          ))}
        </WeekTrail.Root>
        <StreakLine days={streak.currentStreakInDays} />
      </Panel.Root>

      <WeekDayHero
        day={selectedDay}
        today={today}
        isDone={statuses[selectedIndex] === "done"}
        nextDay={nextDay}
        activeSession={activeSession}
        planId={activePlan.id}
        onSelectDay={setSelected}
      />

      {trainingDays.length > 0 ? (
        <Panel.Root>
          <Panel.Header title="Treinos do plano" />
          <View>
            {trainingDays.map((day, dayIndex) => {
              const status = statuses[WEEK_DAYS.indexOf(day.weekDay)]

              return day.workoutDay && day.letter ? (
                <TrainingDayRow
                  key={day.weekDay}
                  isFirst={dayIndex === 0}
                  letter={day.letter}
                  name={day.workoutDay.name}
                  description={describeTrainingDay(day)}
                  status={
                    status === "done" || status === "today" ? status : undefined
                  }
                  onPress={() =>
                    router.navigate({
                      pathname: "/workout/day/[id]",
                      params: {
                        id: day.workoutDay?.id ?? "",
                        planId: activePlan.id,
                      },
                    })
                  }
                />
              ) : null
            })}
          </View>
        </Panel.Root>
      ) : null}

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

      <PlanActionsSheet
        visible={isActionsOpen}
        planName={activePlan.name}
        onClose={() => setIsActionsOpen(false)}
      />
    </Screen>
  )
}

export default WorkoutScreen
