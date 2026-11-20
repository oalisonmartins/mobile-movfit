import { router } from "expo-router"
import { ChevronRight, Moon, Play, RotateCcw } from "lucide-react-native"
import { useUnistyles } from "react-native-unistyles"
import { Button } from "@/components/common/Button"
import { Text } from "@/components/common/Text"
import { WorkoutHero } from "@/components/screens/workout/WorkoutHero"
import { WEEK_DAY_LABELS } from "@/constants/labels"
import type { WeekDay } from "@/enums/workout"
import type { WeekSplitDay } from "@/types/training-volume"
import type { WorkoutSession } from "@/types/workout-session"
import { formatDurationFromSeconds } from "@/utils/dates/format-duration-from-seconds"
import { describeMuscles } from "@/utils/workouts/describe-muscles"
import { describeRelativeWeekDay } from "@/utils/workouts/describe-relative-week-day"

type Props = {
  day: WeekSplitDay
  today: WeekDay
  isDone: boolean
  nextDay: WeekSplitDay | undefined
  activeSession: WorkoutSession | null
  planId: string
  onSelectDay: (weekDay: WeekDay) => void
}

export const WeekDayHero = ({
  day,
  today,
  isDone,
  nextDay,
  activeSession,
  planId,
  onSelectDay,
}: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const isToday = day.weekDay === today
  const dayLabel = isToday ? "Hoje" : WEEK_DAY_LABELS[day.weekDay]
  const workoutDay = day.workoutDay

  const startWorkout = (workoutDayId: string) =>
    router.navigate({
      pathname: "/workout/execute",
      params: { day: workoutDayId },
    })

  const openDetails = (workoutDayId: string) =>
    router.navigate({
      pathname: "/workout/day/[id]",
      params: { id: workoutDayId, planId },
    })

  if (
    activeSession &&
    (isToday || workoutDay?.id === activeSession.workoutDayId)
  ) {
    const sets = activeSession.exercises.flatMap(exercise => exercise.sets)
    const completedSets = sets.filter(
      workoutSet => workoutSet.completedAt !== null,
    ).length

    return (
      <WorkoutHero.Root icon={RotateCcw}>
        <WorkoutHero.Heading
          overline="Treino em andamento"
          title={activeSession.name}
        />
        <WorkoutHero.Progress completed={completedSets} total={sets.length} />
        <Button
          label="Continuar treino"
          icon={RotateCcw}
          size="lg"
          fullWidth
          onPress={() => startWorkout(activeSession.workoutDayId)}
        />
      </WorkoutHero.Root>
    )
  }

  if (!workoutDay) {
    return (
      <WorkoutHero.Root icon={Moon}>
        <WorkoutHero.Heading
          overline={dayLabel}
          title="Dia de descanso"
          description="Seu corpo também treina quando recupera."
        />
        {nextDay?.workoutDay ? (
          <>
            <WorkoutHero.Note>
              Próximo treino:{" "}
              <Text variant="bodyStrong" color={colors.panel.featured.title}>
                {nextDay.workoutDay.name}
              </Text>
              , {describeRelativeWeekDay(nextDay.weekDay, today)}
            </WorkoutHero.Note>
            <Button
              label={`Ver treino ${nextDay.letter}`}
              variant="outline"
              iconRight={ChevronRight}
              fullWidth
              onPress={() => onSelectDay(nextDay.weekDay)}
            />
          </>
        ) : null}
      </WorkoutHero.Root>
    )
  }

  const canStart = !isDone && !activeSession

  return (
    <WorkoutHero.Root letter={day.letter}>
      <WorkoutHero.Heading
        overline={`${dayLabel} · Treino ${day.letter}`}
        title={workoutDay.name}
        description={
          day.focus.length > 0
            ? `Foco em ${describeMuscles(day.focus)}`
            : undefined
        }
        isDone={isDone}
      />
      <WorkoutHero.Stats>
        <WorkoutHero.Stat
          value={String(workoutDay.exercises.length)}
          label={workoutDay.exercises.length === 1 ? "exercício" : "exercícios"}
        />
        <WorkoutHero.Stat
          value={formatDurationFromSeconds(
            workoutDay.estimatedDurationInSeconds,
          )}
          label="duração"
          hasDivider
        />
        <WorkoutHero.Stat
          value={String(day.totalSets)}
          label={day.totalSets === 1 ? "série" : "séries"}
          hasDivider
        />
      </WorkoutHero.Stats>
      <WorkoutHero.Actions>
        {isDone ? (
          <Button
            label={`Ver treino ${day.letter}`}
            variant="outline"
            size="lg"
            style={{ flexGrow: 1 }}
            onPress={() => openDetails(workoutDay.id)}
          />
        ) : (
          <>
            {canStart ? (
              <Button
                label={isToday ? "Começar treino" : "Iniciar este treino"}
                icon={Play}
                variant={isToday ? "primary" : "outline"}
                size="lg"
                style={{ flexGrow: 1 }}
                onPress={() => startWorkout(workoutDay.id)}
              />
            ) : null}
            <Button
              label="Detalhes"
              variant="outline"
              size="lg"
              accessibilityLabel={`Detalhes do treino ${day.letter}`}
              style={{ flexGrow: 1 }}
              onPress={() => openDetails(workoutDay.id)}
            />
          </>
        )}
      </WorkoutHero.Actions>
    </WorkoutHero.Root>
  )
}
