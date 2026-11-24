import { StyleSheet, View } from "react-native"
import { AreaGlow } from "@/components/common/AreaGlow"
import { ErrorState } from "@/components/common/Feedback"
import { Screen } from "@/components/common/Layout"
import { OfflineBanner } from "@/components/common/OfflineBanner"
import { PageSkeleton } from "@/components/common/PageSkeleton"
import { NextWorkoutRow } from "@/components/screens/workout/NextWorkoutRow"
import { WeekSummary } from "@/components/screens/workout/WeekSummary"
import { WeekTrail } from "@/components/screens/workout/WeekTrail"
import { WorkoutDayHero } from "@/components/screens/workout/WorkoutDayHero"
import { WorkoutEmptyState } from "@/components/screens/workout/WorkoutEmptyState"
import { WorkoutHeader } from "@/components/screens/workout/WorkoutHeader"
import { WorkoutPlanMenuSheet } from "@/components/screens/workout/WorkoutPlanMenuSheet"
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
        withDock
        onRefresh={refresh}
        refreshing={isRefreshing}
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
