import { StyleSheet, View } from "react-native"
import { DailyGoals } from "@/components/screens/dashboard/daily-goals"
import { FirstDayChecklist } from "@/components/screens/dashboard/first-day-checklist"
import { NextActionCard } from "@/components/screens/dashboard/next-action-card"
import { TodayAgenda } from "@/components/screens/dashboard/today-agenda"
import { TodayHeader } from "@/components/screens/dashboard/today-header"
import { WeekSummaryLink } from "@/components/screens/dashboard/week-summary-link"
import { AreaGlow } from "@/components/shared/area-glow"
import { ErrorState } from "@/components/shared/feedback"
import { Screen } from "@/components/shared/layout"
import { OfflineBanner } from "@/components/shared/offline-banner"
import { PageSkeleton } from "@/components/shared/page-skeleton"
import { spacing } from "@/constants/theme"
import { TODAY_COPY } from "@/copies/screens/today"
import useToday from "@/hooks/screens/use-today"

interface TodayScreenProps extends ReturnType<typeof useToday> {}

export const TodayScreen = ({
  isPending,
  error,
  isRefreshing,
  header,
  goals,
  nextAction,
  agenda,
  firstDayChecklist,
  weekSummaryLink,
  onEatPress,
  onDrinkPress,
  onTrainPress,
  refresh,
}: TodayScreenProps) => {
  return (
    <View style={styles.container}>
      <Screen
        hasDock
        onRefresh={refresh}
        isRefreshing={isRefreshing}
        contentStyle={styles.content}
      >
        <TodayHeader
          dateLabel={header.dateLabel}
          greeting={header.greeting}
          initials={header.initials}
          onAvatarPress={header.onAvatarPress}
          onNotificationsPress={header.onNotificationsPress}
          progress={header.progress}
          unreadNotificationsCount={header.unreadNotificationsCount}
        />
        <OfflineBanner />

        {isPending && (
          <PageSkeleton.Root accessibilityLabel={TODAY_COPY.loading}>
            <PageSkeleton.Stats />
            <PageSkeleton.Label />
            <PageSkeleton.Action />
            <PageSkeleton.Label width={80} />
            <PageSkeleton.List />
          </PageSkeleton.Root>
        )}

        {!isPending && error && (
          <ErrorState message={error.message} onRetry={refresh} />
        )}

        {!isPending && !error && (
          <>
            <DailyGoals
              goals={goals}
              onEatPress={onEatPress}
              onDrinkPress={onDrinkPress}
              onTrainPress={onTrainPress}
            />

            {firstDayChecklist ? (
              <FirstDayChecklist checklist={firstDayChecklist} />
            ) : (
              <>
                <NextActionCard nextAction={nextAction} />
                <TodayAgenda agenda={agenda} />

                {weekSummaryLink && (
                  <WeekSummaryLink
                    description={weekSummaryLink.description}
                    title={weekSummaryLink.title}
                    onPress={weekSummaryLink.onPress}
                  />
                )}
              </>
            )}
          </>
        )}
      </Screen>

      <AreaGlow area="today" />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    paddingTop: spacing[3],
    gap: spacing[4],
  },
})
