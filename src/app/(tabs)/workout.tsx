import { router } from "expo-router"
import { CheckCircle2, Dumbbell, History, Moon, Play, Plus, SlidersHorizontal } from "lucide-react-native"
import { useState } from "react"
import { View } from "react-native"
import { AppTopbar } from "@/components/AppTopbar"
import { Button } from "@/components/Button"
import { ExerciseListItem } from "@/components/ExerciseListItem"
import { EmptyState, ErrorState, ScreenSkeleton } from "@/components/Feedback"
import { ListRow, PageHeader, Screen } from "@/components/Layout"
import { Panel } from "@/components/Panel"
import { StreakCard } from "@/components/StreakCard"
import { Text } from "@/components/Text"
import { WeekStrip } from "@/components/workout/WeekStrip"
import { WEEK_DAY_LABELS, WEEK_DAY_SHORT_LABELS } from "@/constants/labels"
import { useTheme } from "@/contexts/theme"
import { WEEK_DAYS, type WeekDay } from "@/enums/workout"
import { useActiveWorkoutPlan } from "@/hooks/queries/workout/use-active-workout-plan"
import { useWorkoutHistory } from "@/hooks/use-workout-history"
import { useWorkoutStreak } from "@/hooks/use-workout-streak"
import { formatDurationFromSeconds } from "@/utils/dates/format-duration-from-seconds"
import { formatRelativeTime } from "@/utils/dates/format-relative-time"
import { describeWorkoutDay } from "@/utils/workouts/describe-workout-day"
import { findWorkoutDay } from "@/utils/workouts/find-workout-day"
import { getTodayWeekDay } from "@/utils/workouts/get-today-week-day"

export default function WorkoutScreen() {
  const { colors, spacing, sizes } = useTheme()
  const plan = useActiveWorkoutPlan()
  const history = useWorkoutHistory()
  const streak = useWorkoutStreak()
  const today = getTodayWeekDay()
  const [selected, setSelected] = useState<WeekDay>(today)

  const refetch = () => {
    plan.refetch()
  }
  const refreshing = plan.isRefetching

  if (plan.isPending) {
    return (
      <Screen header={<AppTopbar />}>
        <ScreenSkeleton cards={3} />
      </Screen>
    )
  }

  if (plan.isError) {
    return (
      <Screen header={<AppTopbar />} onRefresh={refetch} refreshing={refreshing}>
        <ErrorState message={plan.error.message} onRetry={refetch} />
      </Screen>
    )
  }

  if (!plan.data) {
    return (
      <Screen header={<AppTopbar />} onRefresh={refetch} refreshing={refreshing}>
        <PageHeader title="Treino" />
        <EmptyState
          icon={Dumbbell}
          title="Você ainda não tem um plano de treino"
          description="Montamos a semana inteira a partir do seu nível, foco muscular e dias disponíveis."
          actionLabel="Gerar meu plano de treino"
          onAction={() => router.navigate("/workout/new")}
        />
      </Screen>
    )
  }

  const activePlan = plan.data
  const selectedDay = findWorkoutDay(activePlan, selected)
  const isTraining = !!selectedDay && !selectedDay.isRest
  const isSelectedToday = selected === today
  const trainingDaysCount = activePlan.workoutDays.filter(workoutDay => !workoutDay.isRest).length

  const startWorkout = (workoutDayId: string) =>
    router.navigate({ pathname: "/workout/execute", params: { day: workoutDayId } })

  return (
    <Screen header={<AppTopbar />} onRefresh={refetch} refreshing={refreshing}>
      <PageHeader
        title={activePlan.name || "Meu treino"}
        subtitle={`${trainingDaysCount} ${trainingDaysCount === 1 ? "treino" : "treinos"} por semana`}
      />

      <Panel.Container>
        <WeekStrip.Root>
          {WEEK_DAYS.map((weekDay, weekDayIndex) => {
            const workoutDay = findWorkoutDay(activePlan, weekDay)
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
            <Button
              label={isSelectedToday ? "Iniciar treino de hoje" : "Iniciar este treino"}
              icon={Play}
              variant={isSelectedToday ? "primary" : "outline"}
              fullWidth
              onPress={() => startWorkout(selectedDay.id)}
            />
          </>
        ) : (
          <EmptyState variant="inline" icon={Moon} title="Seu corpo também treina quando recupera." />
        )}
      </Panel.Container>

      <StreakCard streak={streak} />

      <Panel.Container>
        <Panel.Header title="Histórico" />
        {history.length === 0 ? (
          <EmptyState variant="inline" icon={History} title="Seus treinos concluídos vão aparecer aqui" />
        ) : (
          history.slice(0, 5).map((historyItem, historyIndex) => (
            <View
              key={historyItem.id}
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: spacing[3],
                paddingTop: historyIndex === 0 ? 0 : spacing[3],
                borderTopWidth: historyIndex === 0 ? 0 : 1,
                borderTopColor: colors.surface.divider,
              }}
            >
              <CheckCircle2 size={sizes.icon.lg} color={colors.palette.success} />
              <View style={{ flex: 1 }}>
                <Text variant="bodyStrong">{historyItem.name}</Text>
                <Text variant="caption" tone="muted">
                  {formatRelativeTime(historyItem.finishedAt)} ·{" "}
                  {formatDurationFromSeconds(historyItem.durationInSeconds)} · {historyItem.completedSets}/
                  {historyItem.totalSets} séries
                </Text>
              </View>
            </View>
          ))
        )}
      </Panel.Container>

      <Panel.Container>
        <View>
          <ListRow
            isFirst
            icon={SlidersHorizontal}
            label="Ajustar preferências de treino"
            onPress={() => router.navigate("/preferences")}
          />
          <ListRow icon={Plus} label="Gerar novo plano" onPress={() => router.navigate("/workout/new")} />
        </View>
      </Panel.Container>
    </Screen>
  )
}
