import { History, Share, X } from "lucide-react-native"
import { ScrollView, View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { useUnistyles } from "react-native-unistyles"
import { Button, IconButton } from "@/components/common/Button"
import { EmptyState } from "@/components/common/Feedback"
import { BackHeader, StickyFooter } from "@/components/common/Layout"
import { SessionReport } from "@/components/screens/workout/SessionReport"
import type { WorkoutSessionSummaryState } from "@/hooks/screens/use-workout-session-summary"

type Props = WorkoutSessionSummaryState

export const WorkoutSessionSummaryScreen = ({
  session,
  isNewSession,
  workoutDays,
  letter,
  streakDays,
  onBack,
  onShare,
}: Props) => {
  const {
    theme: { colors, sizes, spacing },
  } = useUnistyles()
  const insets = useSafeAreaInsets()

  return (
    <View style={{ flex: 1, backgroundColor: colors.surface.background }}>
      <BackHeader
        title={isNewSession ? "Resumo do treino" : "Detalhes do treino"}
        onBack={onBack}
        backIcon={isNewSession ? X : undefined}
        backLabel={isNewSession ? "Fechar resumo" : undefined}
        right={
          session ? (
            <IconButton
              icon={Share}
              tone="ghost"
              iconSize={sizes.icon.lg}
              iconColor={colors.text.secondary}
              accessibilityLabel="Compartilhar treino"
              onPress={onShare}
            />
          ) : null
        }
      />
      {session ? (
        <SessionReport.Root session={session}>
          <ScrollView
            contentContainerStyle={{
              padding: sizes.screen.paddingX,
              gap: sizes.screen.sectionGap,
              paddingBottom:
                (isNewSession
                  ? sizes.screen.contentBottomWithFooter + spacing[10]
                  : sizes.screen.paddingX) + insets.bottom,
            }}
          >
            {isNewSession ? (
              <>
                <SessionReport.Celebration
                  letter={letter}
                  streakDays={streakDays}
                />
                <SessionReport.Highlights />
                <SessionReport.WeeklyGoals workoutDays={workoutDays} />
                <SessionReport.Records />
              </>
            ) : (
              <SessionReport.Summary />
            )}
            {session.exercises.map(exercise => (
              <SessionReport.Exercise
                key={exercise.workoutExerciseId}
                exercise={exercise}
              />
            ))}
          </ScrollView>
        </SessionReport.Root>
      ) : (
        <View style={{ padding: sizes.screen.paddingX }}>
          <EmptyState
            icon={History}
            title="Treino não encontrado"
            description="Esse registro não está mais salvo neste aparelho."
          />
        </View>
      )}
      {isNewSession && session ? (
        <StickyFooter>
          <View style={{ flex: 1, gap: spacing[1.5] }}>
            <Button
              label="Compartilhar treino"
              icon={Share}
              size="lg"
              fullWidth
              onPress={onShare}
            />
            <Button
              label="Agora não"
              variant="ghost"
              fullWidth
              onPress={onBack}
            />
          </View>
        </StickyFooter>
      ) : null}
    </View>
  )
}
