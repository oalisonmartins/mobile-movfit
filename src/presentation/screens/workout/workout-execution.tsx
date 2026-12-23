import { Flag, X } from "lucide-react-native"
import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { WorkoutSession } from "@/presentation/components/screens/workout/session"
import { WORKOUT_EXECUTION_COPY } from "@/presentation/copies/screens/workout-execution"
import type { UseWorkoutExecutionReturn } from "@/presentation/hooks/screens/workout/use-workout-execution"
import {
  EmptyState,
  ErrorState,
  ScreenSkeleton,
} from "@/shared/components/feedback"
import { BackHeader } from "@/shared/components/layout"
import { sizes } from "@/shared/theme"

interface WorkoutExecutionScreenProps extends UseWorkoutExecutionReturn {}

export function WorkoutExecutionScreen({
  isLoading,
  errorMessage,
  onRetry,
  onBack,
  session,
  exerciseKey,
  onLeave,
  onFinish,
  finishSheet,
  leaveSheet,
}: WorkoutExecutionScreenProps) {
  const {
    theme: { colors },
  } = useUnistyles()

  if (isLoading || !session) {
    function renderPlaceholder() {
      if (isLoading) {
        return <ScreenSkeleton />
      }
      if (errorMessage) {
        return <ErrorState message={errorMessage} onRetry={onRetry} />
      }

      return (
        <EmptyState
          icon={Flag}
          title={WORKOUT_EXECUTION_COPY.notFound}
          description={WORKOUT_EXECUTION_COPY.notFoundDescription}
        />
      )
    }

    return (
      <View
        style={[
          styles.container,
          { backgroundColor: colors.surface.background },
        ]}
      >
        <BackHeader
          title={WORKOUT_EXECUTION_COPY.title}
          backIcon={X}
          onBack={onBack}
        />
        <View style={styles.placeholder}>{renderPlaceholder()}</View>
      </View>
    )
  }

  return (
    <WorkoutSession.Root session={session}>
      <WorkoutSession.SessionHeader onLeave={onLeave} />
      <WorkoutSession.Content key={exerciseKey}>
        <WorkoutSession.ExerciseTitle />
        <WorkoutSession.TodayTargetCard />
        <WorkoutSession.SetGrid />
      </WorkoutSession.Content>
      <WorkoutSession.ExerciseFooter onFinish={onFinish} />
      <WorkoutSession.SetTypeSheet />
      <WorkoutSession.SetDetailsSheet />
      <WorkoutSession.SessionExercisesSheet onFinish={onFinish} />
      <WorkoutSession.GuideSheet />
      <WorkoutSession.FinishSheet {...finishSheet} />
      <WorkoutSession.LeaveSheet {...leaveSheet} />
    </WorkoutSession.Root>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  placeholder: {
    padding: sizes.screen.paddingX,
  },
})
