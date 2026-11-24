import { History } from "lucide-react-native"
import { StyleSheet } from "react-native"
import { MonthCalendar } from "@/components/screens/workout-history/month-calendar"
import { SessionList } from "@/components/screens/workout-history/session-list"
import { EmptyState } from "@/components/shared/feedback"
import { BackHeader, Screen } from "@/components/shared/layout"
import { Text } from "@/components/shared/text"
import { spacing } from "@/constants/theme"
import { WORKOUT_HISTORY_COPY } from "@/copies/screens/workout-history"
import type { WorkoutHistoryState } from "@/hooks/screens/use-workout-history"

type Props = WorkoutHistoryState

export const WorkoutHistoryScreen = ({
  isEmpty,
  onBack,
  calendar,
  listTitle,
  sessions,
}: Props) => (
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
            {sessions.map(({ key, ...session }) => (
              <SessionList.Row key={key} {...session} />
            ))}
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

const styles = StyleSheet.create({
  content: {
    gap: spacing[4],
  },
  emptyMonth: {
    textAlign: "center",
  },
})
