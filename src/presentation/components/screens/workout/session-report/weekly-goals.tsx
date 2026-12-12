import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { MUSCLE_LABELS } from "@/constants/labels"
import { WEEKLY_SETS_RANGE } from "@/constants/workout-volume"
import type { WorkoutDay } from "@/domain/types/workout"
import { SetPips } from "@/presentation/components/screens/workout/set-pips"
import { Panel } from "@/presentation/components/shared/panel"
import { Text } from "@/presentation/components/shared/text"
import { getDoneSetsByMuscle } from "@/utils/workouts/get-done-sets-by-muscle"
import { getGoalsReachedBySession } from "@/utils/workouts/get-goals-reached-by-session"
import { getWeeklyGoalProgress } from "@/utils/workouts/get-weekly-goal-progress"
import { countValidSetsByMuscle } from "@/utils/workouts/sessions/count-valid-sets-by-muscle"
import { useSessionReport } from "./context"

interface WeeklyGoalsProps {
  workoutDays: WorkoutDay[]
}

export const WeeklyGoals = ({ workoutDays }: WeeklyGoalsProps) => {
  const {
    theme: { colors, spacing },
  } = useUnistyles()
  const { session, sessions, setTypeOptions } = useSessionReport()

  const before = getWeeklyGoalProgress({
    sessions: sessions.filter(item => item.id !== session.id),
    workoutDays,
    setTypeOptions,
  })
  const gained = countValidSetsByMuscle({
    session,
    workoutDays,
    setTypeOptions,
  })
  const rows = before.muscles.filter(row => (gained[row.muscle] ?? 0) > 0)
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
