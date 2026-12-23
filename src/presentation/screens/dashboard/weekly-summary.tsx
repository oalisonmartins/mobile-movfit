import { Share2 } from "lucide-react-native"
import { StyleSheet, View } from "react-native"
import { WeekNavigator } from "@/presentation/components/screens/weekly-summary/week-navigator"
import { WeeklyAreaRow } from "@/presentation/components/screens/weekly-summary/weekly-area-row"
import { WeeklyHeadline } from "@/presentation/components/screens/weekly-summary/weekly-headline"
import { WEEKLY_SUMMARY_COPY } from "@/presentation/copies/screens/weekly-summary"
import type { UseWeeklySummaryReturn } from "@/presentation/hooks/screens/dashboard/use-weekly-summary"
import { IconButton } from "@/shared/components/button"
import { ErrorState, ScreenSkeleton } from "@/shared/components/feedback"
import { BackHeader, Screen } from "@/shared/components/layout"
import { Text } from "@/shared/components/text"
import { spacing } from "@/shared/theme"

interface WeeklySummaryScreenProps extends UseWeeklySummaryReturn {}

export function WeeklySummaryScreen({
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
}: WeeklySummaryScreenProps) {
  return (
    <Screen
      hasDock={false}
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
            {rows.map(({ key, ...row }) => {
              return <WeeklyAreaRow key={key} {...row} />
            })}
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
