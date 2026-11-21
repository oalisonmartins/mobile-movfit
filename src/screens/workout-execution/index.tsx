import { Flag, X } from "lucide-react-native"
import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { ConfirmSheet } from "@/components/common/BottomSheet"
import { Button } from "@/components/common/Button"
import {
  EmptyState,
  ErrorState,
  ScreenSkeleton,
} from "@/components/common/Feedback"
import { BackHeader } from "@/components/common/Layout"
import { WorkoutSession } from "@/components/screens/workout/Session"
import { sizes } from "@/constants/theme"
import { WORKOUT_EXECUTION_COPY } from "@/copies/screens/workout-execution"
import type { WorkoutExecutionState } from "@/hooks/useWorkoutExecution"

type Props = WorkoutExecutionState

export const WorkoutExecutionScreen = ({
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
}: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()

  if (isLoading || !session) {
    const renderPlaceholder = () => {
      if (isLoading) return <ScreenSkeleton />
      if (errorMessage)
        return <ErrorState message={errorMessage} onRetry={onRetry} />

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

  const { pendingSetsCount, completedSetsCount, ...finishSheetProps } =
    finishSheet
  const { onDiscard, ...leaveSheetProps } = leaveSheet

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
      <ConfirmSheet
        {...finishSheetProps}
        title="Concluir o treino agora?"
        description={
          pendingSetsCount > 0
            ? `${pendingSetsCount} ${pendingSetsCount === 1 ? "série ainda não foi concluída e não será salva" : "séries ainda não foram concluídas e não serão salvas"}.`
            : `Você registrou ${completedSetsCount === 1 ? "a série" : `as ${completedSetsCount} séries`} do treino. Depois de concluir, dá para ver o resumo e compartilhar.`
        }
        confirmLabel="Concluir treino"
        cancelLabel="Continuar treinando"
      />
      <ConfirmSheet
        {...leaveSheetProps}
        title="Sair do treino?"
        description="Seu progresso fica salvo e você pode continuar depois de onde parou."
        confirmLabel="Sair e continuar depois"
      >
        <Button label="Descartar treino" variant="ghost" onPress={onDiscard} />
      </ConfirmSheet>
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
