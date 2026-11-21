import { StyleSheet, View } from "react-native"
import { AreaGlow } from "@/components/common/AreaGlow"
import { ErrorState, ScreenSkeleton } from "@/components/common/Feedback"
import { Screen } from "@/components/common/Layout"
import { DailyGoals } from "@/components/screens/dashboard/DailyGoals"
import { FirstDayChecklist } from "@/components/screens/dashboard/FirstDayChecklist"
import { NextActionCard } from "@/components/screens/dashboard/NextActionCard"
import { TodayAgenda } from "@/components/screens/dashboard/TodayAgenda"
import { TodayHeader } from "@/components/screens/dashboard/TodayHeader"
import { WeekSummaryLink } from "@/components/screens/dashboard/WeekSummaryLink"
import { spacing } from "@/constants/theme"
import type { TodayState } from "@/hooks/useToday"

type Props = TodayState

export const TodayScreen = ({
  isPending,
  error,
  isRefreshing,
  refresh,
  header,
  goals,
  nextAction,
  agenda,
  firstDayChecklist,
  weekSummaryLink,
  onEatPress,
  onDrinkPress,
  onTrainPress,
}: Props) => {
  return (
    <View style={styles.container}>
      <Screen
        withDock
        onRefresh={refresh}
        refreshing={isRefreshing}
        contentStyle={styles.content}
      >
        <TodayHeader {...header} />

        {isPending ? <ScreenSkeleton cards={3} /> : null}

        {!isPending && error ? (
          <ErrorState message={error.message} onRetry={refresh} />
        ) : null}

        {!isPending && !error ? (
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
                {weekSummaryLink ? (
                  <WeekSummaryLink {...weekSummaryLink} />
                ) : null}
              </>
            )}
          </>
        ) : null}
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
