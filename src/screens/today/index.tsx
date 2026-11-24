import { StyleSheet, View } from "react-native"
import { AreaGlow } from "@/components/common/AreaGlow"
import { ErrorState } from "@/components/common/Feedback"
import { Screen } from "@/components/common/Layout"
import { OfflineBanner } from "@/components/common/OfflineBanner"
import { PageSkeleton } from "@/components/common/PageSkeleton"
import { DailyGoals } from "@/components/screens/dashboard/DailyGoals"
import { FirstDayChecklist } from "@/components/screens/dashboard/FirstDayChecklist"
import { NextActionCard } from "@/components/screens/dashboard/NextActionCard"
import { TodayAgenda } from "@/components/screens/dashboard/TodayAgenda"
import { TodayHeader } from "@/components/screens/dashboard/TodayHeader"
import { WeekSummaryLink } from "@/components/screens/dashboard/WeekSummaryLink"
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
        withDock
        onRefresh={refresh}
        refreshing={isRefreshing}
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
