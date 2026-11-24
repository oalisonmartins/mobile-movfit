import { StyleSheet, View } from "react-native"
import { NextWorkoutRow } from "@/components/screens/workout/next-workout-row"
import { WeekSummary } from "@/components/screens/workout/week-summary"
import { WeekTrail } from "@/components/screens/workout/week-trail"
import { WorkoutDayHero } from "@/components/screens/workout/workout-day-hero"
import { WorkoutEmptyState } from "@/components/screens/workout/workout-empty-state"
import { WorkoutHeader } from "@/components/screens/workout/workout-header"
import { WorkoutPlanMenuSheet } from "@/components/screens/workout/workout-plan-menu-sheet"
import { AreaGlow } from "@/components/shared/area-glow"
import { ErrorState } from "@/components/shared/feedback"
import { Screen } from "@/components/shared/layout"
import { OfflineBanner } from "@/components/shared/offline-banner"
import { PageSkeleton } from "@/components/shared/page-skeleton"
import { spacing } from "@/constants/theme"
import { WORKOUT_COPY } from "@/copies/screens/workout"
import type { WorkoutState } from "@/hooks/screens/use-workout"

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
