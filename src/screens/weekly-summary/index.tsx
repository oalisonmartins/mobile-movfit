import { Share2 } from "lucide-react-native"
import { StyleSheet, View } from "react-native"
import { IconButton } from "@/components/common/Button"
import { ErrorState, ScreenSkeleton } from "@/components/common/Feedback"
import { BackHeader, Screen } from "@/components/common/Layout"
import { Text } from "@/components/common/Text"
import { WeeklyAreaRow } from "@/components/screens/weekly-summary/WeeklyAreaRow"
import { WeeklyHeadline } from "@/components/screens/weekly-summary/WeeklyHeadline"
import { WeekNavigator } from "@/components/screens/weekly-summary/WeekNavigator"
import { spacing } from "@/constants/theme"
import { WEEKLY_SUMMARY_COPY } from "@/copies/screens/weekly-summary"
import type { WeeklySummaryState } from "@/hooks/screens/use-weekly-summary"

type Props = WeeklySummaryState

export const WeeklySummaryScreen = ({
  isPending,
  error,
  rangeLabel,
  canGoToNextWeek,
  headline,
  details,
  rows,
  onBack,
  onShare,
  onPreviousWeek,
  onNextWeek,
  onRetry,
}: Props) => {
  return (
    <Screen
      withDock={false}
      contentStyle={styles.content}
      header={
        <BackHeader
          title={WEEKLY_SUMMARY_COPY.title}
          onBack={onBack}
          right={
            <IconButton
              icon={Share2}
              tone="ghost"
              accessibilityLabel={WEEKLY_SUMMARY_COPY.share}
              onPress={onShare}
            />
          }
        />
      }
    >
      <WeekNavigator
        rangeLabel={rangeLabel}
        canGoToNextWeek={canGoToNextWeek}
        onPreviousWeek={onPreviousWeek}
        onNextWeek={onNextWeek}
      />

      {isPending ? <ScreenSkeleton cards={3} /> : null}

      {!isPending && error ? (
        <ErrorState message={error.message} onRetry={onRetry} />
      ) : null}

      {!isPending && !error ? (
        <>
          <WeeklyHeadline headline={headline} details={details} />
          <View>
            {rows.map(({ key, ...row }) => (
              <WeeklyAreaRow key={key} {...row} />
            ))}
          </View>
          <Text variant="caption" tone="muted">
            {WEEKLY_SUMMARY_COPY.legend}
          </Text>
        </>
      ) : null}
    </Screen>
  )
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: spacing[5],
    gap: spacing[4],
  },
})
