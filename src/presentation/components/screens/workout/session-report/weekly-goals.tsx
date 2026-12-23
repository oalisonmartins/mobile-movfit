import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import {
  countValidSetsByMuscle,
  getDoneSetsByMuscle,
  getGoalsReachedBySession,
  WEEKLY_SETS_RANGE,
} from "@/application/adapters/workout"
import { getWeeklyGoalProgress } from "@/application/helpers/workouts/get-weekly-goal-progress"
import { SetPips } from "@/presentation/components/screens/workout/set-pips"
import { MUSCLE_LABELS } from "@/presentation/constants/labels"
import { useSessionReport } from "@/presentation/hooks/components/use-session-report"
import { Panel } from "@/shared/components/panel"
import { Text } from "@/shared/components/text"
import type { WorkoutDay } from "@/shared/contracts/workout"

interface WeeklyGoalsProps {
  workoutDays: WorkoutDay[]
}

export function WeeklyGoals({ workoutDays }: WeeklyGoalsProps) {
  const {
    theme: { colors, spacing },
  } = useUnistyles()
  const { session, sessions, setTypeOptions } = useSessionReport()

  const before = getWeeklyGoalProgress({
    sessions: sessions.filter(item => {
      return item.id !== session.id
    }),
    workoutDays,
    setTypeOptions,
  })
  const gained = countValidSetsByMuscle({
    session,
    workoutDays,
    setTypeOptions,
  })
  const rows = before.muscles.filter(row => {
    return (gained[row.muscle] ?? 0) > 0
  })
  const doneBefore = getDoneSetsByMuscle(before)
  const newGoalsCount = getGoalsReachedBySession({
    doneBefore,
    added: gained,
  }).length

  if (rows.length === 0) {
    return null
  }

  return (
    <Panel.Root>
      <Panel.Header
        title="Metas da semana"
        action={
          newGoalsCount > 0 ? (
            <Text variant="captionStrong" tone="success">
              {newGoalsCount}{" "}
              {newGoalsCount === 1 ? "nova meta" : "novas metas"}
            </Text>
          ) : undefined
        }
      />

      <View style={{ gap: spacing[2.5] }}>
        {rows.map(row => {
          const gainedSets = gained[row.muscle] ?? 0

          return (
            <SetPips.Row
              key={row.muscle}
              label={MUSCLE_LABELS[row.muscle]}
              variant="goal"
              done={row.doneSets + gainedSets}
              planned={row.plannedSets}
              gained={gainedSets}
            />
          )
        })}
      </View>

      <Text variant="caption" color={colors.text.muted}>
        Contorno claro: séries deste treino. Verde: meta de{" "}
        {WEEKLY_SETS_RANGE.min} séries batida.
      </Text>
    </Panel.Root>
  )
}
