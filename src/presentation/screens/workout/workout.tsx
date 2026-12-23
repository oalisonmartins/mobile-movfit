import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { OfflineBanner } from "@/presentation/components/offline-banner"
import { NextWorkoutRow } from "@/presentation/components/screens/workout/next-workout-row"
import { WeekSummary } from "@/presentation/components/screens/workout/week-summary"
import { WeekTrail } from "@/presentation/components/screens/workout/week-trail"
import { WorkoutDayHero } from "@/presentation/components/screens/workout/workout-day-hero"
import { WorkoutEmptyState } from "@/presentation/components/screens/workout/workout-empty-state"
import { WorkoutHeader } from "@/presentation/components/screens/workout/workout-header"
import { WorkoutPlanMenuSheet } from "@/presentation/components/screens/workout/workout-plan-menu-sheet"
import { WORKOUT_COPY } from "@/presentation/copies/screens/workout"
import { UseWorkoutReturn } from "@/presentation/hooks/screens/workout/use-workout"
import { AreaGlow } from "@/shared/components/area-glow"
import { ErrorState } from "@/shared/components/feedback"
import { Screen } from "@/shared/components/layout"
import { PageSkeleton } from "@/shared/components/page-skeleton"

interface WorkoutScreenProps extends UseWorkoutReturn {}

export function WorkoutScreen({
  isPending,
  error,
  isRefreshing,
  refresh,
  hasPlan,
  header,
  summary,
  trail,
  hero,
  nextWorkout,
  emptyState,
  menuSheet,
}: WorkoutScreenProps) {
  function renderContent() {
    if (isPending) {
      return (
        <PageSkeleton.Root accessibilityLabel={WORKOUT_COPY.loading}>
          <PageSkeleton.Trail />
          <PageSkeleton.Action />
          <PageSkeleton.List rows={1} />
        </PageSkeleton.Root>
      )
    }

    if (error) {
      return <ErrorState message={error.message} onRetry={refresh} />
    }

    if (!hasPlan) {
      return <WorkoutEmptyState {...emptyState} />
    }

    return (
      <>
        <WeekTrail.Root accessibilityLabel={WORKOUT_COPY.weekLabel}>
          {trail.map(({ key, ...day }) => {
            return <WeekTrail.Day key={key} {...day} />
          })}
        </WeekTrail.Root>
        {hero ? <WorkoutDayHero hero={hero} /> : null}
        {nextWorkout ? <NextWorkoutRow {...nextWorkout} /> : null}
      </>
    )
  }

  return (
    <View style={styles.container}>
      <Screen
        hasDock
        onRefresh={refresh}
        isRefreshing={isRefreshing}
        contentStyle={styles.content}
      >
        <WorkoutHeader {...header} />
        <OfflineBanner />
        <WeekSummary {...summary} />
        {renderContent()}
      </Screen>
      <AreaGlow area="workout" />
      {hasPlan ? <WorkoutPlanMenuSheet {...menuSheet} /> : null}
    </View>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    container: {
      flex: 1,
    },
    content: {
      paddingTop: theme.spacing[3],
      gap: theme.spacing[4],
    },
  }
})
