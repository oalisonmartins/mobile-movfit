import { History } from "lucide-react-native"
import { StyleSheet } from "react-native"
import { MonthCalendar } from "@/presentation/components/screens/workout-history/month-calendar"
import { SessionList } from "@/presentation/components/screens/workout-history/session-list"
import { WORKOUT_HISTORY_COPY } from "@/presentation/copies/screens/workout-history"
import type { UseWorkoutHistoryReturn } from "@/presentation/hooks/screens/workout/use-workout-history"
import { EmptyState } from "@/shared/components/feedback"
import { BackHeader, Screen } from "@/shared/components/layout"
import { Text } from "@/shared/components/text"
import { spacing } from "@/shared/theme"

interface WorkoutHistoryScreenProps extends UseWorkoutHistoryReturn {}

export function WorkoutHistoryScreen({
  isEmpty,
  onBack,
  calendar,
  listTitle,
  sessions,
}: WorkoutHistoryScreenProps) {
  return (
    <Screen
      hasDock={false}
      contentStyle={styles.content}
      header={<BackHeader title={WORKOUT_HISTORY_COPY.title} onBack={onBack} />}
    >
      {isEmpty ? (
        <EmptyState icon={History} title={WORKOUT_HISTORY_COPY.empty} />
      ) : (
        <>
          <MonthCalendar {...calendar} />
          {sessions.length > 0 ? (
            <SessionList.Root title={listTitle}>
              {sessions.map(({ key, ...session }) => {
                return <SessionList.Row key={key} {...session} />
              })}
            </SessionList.Root>
          ) : (
            <Text variant="sm" tone="muted" style={styles.emptyMonth}>
              {WORKOUT_HISTORY_COPY.emptyMonth}
            </Text>
          )}
        </>
      )}
    </Screen>
  )
}

const styles = StyleSheet.create({
  content: {
    gap: spacing[4],
  },
  emptyMonth: {
    textAlign: "center",
  },
})
