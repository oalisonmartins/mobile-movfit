import { StyleSheet, View } from "react-native"
import { spacing } from "@/constants/theme"
import { NextWorkoutRow } from "@/presentation/components/screens/workout/next-workout-row"
import { WeekSummary } from "@/presentation/components/screens/workout/week-summary"
import { WeekTrail } from "@/presentation/components/screens/workout/week-trail"
import { WorkoutDayHero } from "@/presentation/components/screens/workout/workout-day-hero"
import { WorkoutEmptyState } from "@/presentation/components/screens/workout/workout-empty-state"
import { WorkoutHeader } from "@/presentation/components/screens/workout/workout-header"
import { WorkoutPlanMenuSheet } from "@/presentation/components/screens/workout/workout-plan-menu-sheet"
import { AreaGlow } from "@/presentation/components/shared/area-glow"
import { ErrorState } from "@/presentation/components/shared/feedback"
import { Screen } from "@/presentation/components/shared/layout"
import { OfflineBanner } from "@/presentation/components/shared/offline-banner"
import { PageSkeleton } from "@/presentation/components/shared/page-skeleton"
import { WORKOUT_COPY } from "@/presentation/copies/screens/workout"
import type { WorkoutState } from "@/presentation/hooks/screens/use-workout"

type Props = WorkoutState

export const WorkoutScreen = ({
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
}: Props) => {
  const renderContent = () => {
    if (isPending)
      return (
        <PageSkeleton.Root accessibilityLabel={WORKOUT_COPY.loading}>
          <PageSkeleton.Trail />
          <PageSkeleton.Action />
          <PageSkeleton.List rows={1} />
        </PageSkeleton.Root>
      )
    if (error) return <ErrorState message={error.message} onRetry={refresh} />
    if (!hasPlan) return <WorkoutEmptyState {...emptyState} />

    return (
      <>
        <WeekTrail.Root accessibilityLabel={WORKOUT_COPY.weekLabel}>
          {trail.map(({ key, ...day }) => (
            <WeekTrail.Day key={key} {...day} />
          ))}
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

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    paddingTop: spacing[3],
    gap: spacing[4],
  },
})
