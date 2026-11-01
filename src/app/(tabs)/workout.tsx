import { router } from "expo-router"
import { CheckCircle2, Dumbbell, History, Moon, Play, Plus } from "lucide-react-native"
import { useState } from "react"
import { Pressable, ScrollView, View } from "react-native"
import { AppTopbar } from "@/components/AppTopbar"
import { Button } from "@/components/Button"
import { ExerciseListItem } from "@/components/ExerciseListItem"
import { EmptyState, ErrorState, ScreenSkeleton } from "@/components/Feedback"
import { KeyValueRow, PageHeader, Screen } from "@/components/Layout"
import { Panel } from "@/components/Panel"
import { StreakCard } from "@/components/StreakCard"
import { Text } from "@/components/Text"
import {
  EXPERIENCE_LEVEL_LABELS,
  GOAL_LABELS,
  MUSCLE_LABELS,
  SESSIONS_DURATION_LABELS,
  WEEK_DAY_LABELS,
  WEEK_DAY_SHORT_LABELS,
} from "@/constants/labels"
import { useTheme } from "@/contexts/theme"
import { WEEK_DAYS, type WeekDay } from "@/enums/workout"
import { useActiveWorkoutPlan } from "@/hooks/queries/workout/use-active-workout-plan"
import { useWorkoutPreference } from "@/hooks/queries/workout/use-workout-preference"
import { useWorkoutHistory } from "@/hooks/use-workout-history"
import { useWorkoutStreak } from "@/hooks/use-workout-streak"
import { formatDurationFromSeconds } from "@/utils/dates/format-duration-from-seconds"
import { formatRelativeTime } from "@/utils/dates/format-relative-time"
import { joinLabels } from "@/utils/join-labels"
import { describeWorkoutDay } from "@/utils/workouts/describe-workout-day"
import { findWorkoutDay } from "@/utils/workouts/find-workout-day"
import { getTodayWeekDay } from "@/utils/workouts/get-today-week-day"

export default function WorkoutScreen() {
  const { colors, spacing, radii, sizes } = useTheme()
  const plan = useActiveWorkoutPlan()
  const preference = useWorkoutPreference()
  const history = useWorkoutHistory()
  const streak = useWorkoutStreak()
  const today = getTodayWeekDay()
  const [selected, setSelected] = useState<WeekDay>(today)

  const refetch = () => {
    plan.refetch()
    preference.refetch()
  }
  const refreshing = plan.isRefetching || preference.isRefetching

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
        <PageHeader eyebrow="Treino" title="Seu treino" subtitle="Nenhum plano ativo" />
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

  const p = plan.data
  const todayDay = findWorkoutDay(p, today)
  const day = findWorkoutDay(p, selected)
  const isTraining = !!day && !day.isRest
  const d = colors.workout.day

  const start = (id: string) => router.navigate({ pathname: "/workout/execute", params: { day: id } })

  return (
    <Screen header={<AppTopbar />} onRefresh={refetch} refreshing={refreshing}>
      <PageHeader
        eyebrow="Treino"
        title={p.name || "Meu treino"}
        subtitle={`${GOAL_LABELS[p.goal]}`}
        actions={
          <>
            <Button
              label="Novo plano"
              icon={Plus}
              variant="outline"
              size="sm"
              onPress={() => router.navigate("/workout/new")}
            />
            {todayDay && !todayDay.isRest && (
              <Button label="Iniciar treino de hoje" icon={Play} size="sm" onPress={() => start(todayDay.id)} />
            )}
          </>
        }
      />

      <Panel.Container>
        <Panel.Header title="Cronograma da semana" />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: spacing[2] }}>
          {WEEK_DAYS.map(weekDay => {
            const wd = findWorkoutDay(p, weekDay)
            const rest = !wd || wd.isRest
            const on = weekDay === selected
            return (
              <Pressable
                key={weekDay}
                onPress={() => setSelected(weekDay)}
                accessibilityRole="tab"
                accessibilityState={{ selected: on }}
                accessibilityLabel={`${WEEK_DAY_LABELS[weekDay]}: ${rest ? "descanso" : wd?.name}`}
                style={{
                  width: 92,
                  minHeight: 88,
                  padding: spacing[3],
                  gap: spacing[1],
                  borderRadius: radii.tile,
                  borderWidth: 1.5,
                  borderColor: on ? d.selectedBackground : d.border,
                  backgroundColor: on ? d.selectedBackground : rest ? d.restBackground : d.background,
                }}
              >
                <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
                  <Text variant="micro" color={on ? d.selectedTag : d.tag}>
                    {WEEK_DAY_SHORT_LABELS[weekDay]}
                  </Text>
                  {weekDay === today ? (
                    <View
                      style={{
                        width: 6,
                        height: 6,
                        borderRadius: 3,
                        backgroundColor: on ? d.selectedText : d.todayDot,
                      }}
                    />
                  ) : null}
                </View>
                <Text
                  variant="label"
                  color={on ? d.selectedText : rest ? d.restText : d.text}
                  numberOfLines={rest ? 1 : 2}
                  adjustsFontSizeToFit={rest}
                  minimumFontScale={0.85}
                >
                  {rest ? "Descanso" : wd?.name}
                </Text>
                {!rest && wd ? (
                  <Text variant="micro" color={on ? d.selectedTag : d.restText}>
                    {formatDurationFromSeconds(wd.estimatedDurationInSeconds)}
                  </Text>
                ) : null}
              </Pressable>
            )
          })}
        </ScrollView>
      </Panel.Container>

      <Panel.Container>
        <Panel.Header
          title={isTraining ? day.name : "Descanso"}
          description={
            isTraining ? `${WEEK_DAY_LABELS[selected]} · ${describeWorkoutDay(day)}` : WEEK_DAY_LABELS[selected]
          }
          action={
            isTraining ? <Button label="Iniciar" variant="outline" size="sm" onPress={() => start(day.id)} /> : null
          }
        />
        {isTraining ? (
          <View>
            {day.exercises
              .slice()
              .sort((a, b) => a.order - b.order)
              .map((exercise, i) => (
                <ExerciseListItem key={exercise.id} exercise={exercise} index={i} first={i === 0} />
              ))}
          </View>
        ) : (
          <EmptyState
            variant="inline"
            icon={Moon}
            title={`${selected === today ? "Hoje é dia de descanso" : "Dia de descanso"}. Seu corpo também treina quando recupera.`}
          />
        )}
      </Panel.Container>

      <StreakCard streak={streak} />

      <Panel.Container>
        <Panel.Header title="Histórico" />
        {history.length === 0 ? (
          <EmptyState variant="inline" icon={History} title="Seus treinos concluídos vão aparecer aqui" />
        ) : (
          history.slice(0, 5).map((h, i) => (
            <View
              key={h.id}
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: spacing[3],
                paddingTop: i === 0 ? 0 : spacing[3],
                borderTopWidth: i === 0 ? 0 : 1,
                borderTopColor: colors.surface.divider,
              }}
            >
              <CheckCircle2 size={sizes.icon.lg} color={colors.palette.success} />
              <View style={{ flex: 1 }}>
                <Text variant="bodyStrong">{h.name}</Text>
                <Text variant="caption" tone="muted">
                  {formatRelativeTime(h.finishedAt)} · {formatDurationFromSeconds(h.durationInSeconds)} ·{" "}
                  {h.completedSets}/{h.totalSets} séries
                </Text>
              </View>
            </View>
          ))
        )}
      </Panel.Container>

      {preference.data ? (
        <Panel.Container>
          <Panel.Header
            title="Preferências de treino"
            action={
              <Panel.Link
                accessibilityLabel="Editar preferências de treino"
                onPress={() => router.navigate("/preferences")}
              />
            }
          />
          <View>
            <KeyValueRow first label="Nível" value={EXPERIENCE_LEVEL_LABELS[preference.data.experienceLevel]} />
            <KeyValueRow label="Sessões" value={SESSIONS_DURATION_LABELS[preference.data.sessionsDuration]} />
            <KeyValueRow label="Dias por semana" value={String(preference.data.availableDaysPerWeek)} />
            <KeyValueRow
              label="Foco muscular"
              value={joinLabels(
                preference.data.emphasizedMuscles.map(m => MUSCLE_LABELS[m]),
                "Nenhum",
              )}
            />
          </View>
        </Panel.Container>
      ) : null}
    </Screen>
  )
}
