import { StyleSheet, View } from "react-native"
import { spacing } from "@/constants/theme"
import { DailyGoals } from "@/presentation/components/screens/dashboard/daily-goals"
import { FirstDayChecklist } from "@/presentation/components/screens/dashboard/first-day-checklist"
import { NextActionCard } from "@/presentation/components/screens/dashboard/next-action-card"
import { TodayAgenda } from "@/presentation/components/screens/dashboard/today-agenda"
import { TodayHeader } from "@/presentation/components/screens/dashboard/today-header"
import { WeekSummaryLink } from "@/presentation/components/screens/dashboard/week-summary-link"
import { AreaGlow } from "@/presentation/components/shared/area-glow"
import { ErrorState } from "@/presentation/components/shared/feedback"
import { Screen } from "@/presentation/components/shared/layout"
import { OfflineBanner } from "@/presentation/components/shared/offline-banner"
import { PageSkeleton } from "@/presentation/components/shared/page-skeleton"
import { TODAY_COPY } from "@/presentation/copies/screens/today"
import useToday from "@/presentation/hooks/screens/use-today"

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
