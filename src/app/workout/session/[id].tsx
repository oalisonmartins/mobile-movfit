import { router, useLocalSearchParams } from "expo-router"
import { History, Share, X } from "lucide-react-native"
import { ScrollView, View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { useUnistyles } from "react-native-unistyles"
import { Button, IconButton } from "@/components/common/Button"
import { EmptyState } from "@/components/common/Feedback"
import { BackHeader, StickyFooter } from "@/components/common/Layout"
import { SessionReport } from "@/components/screens/workout/SessionReport"
import { useWorkoutPlanDays } from "@/hooks/queries/workout/use-workout-plan-days"
import { useWorkoutSessionDetail } from "@/hooks/use-workout-session-detail"
import { useWorkoutStreak } from "@/hooks/use-workout-streak"
import { buildWeekSplit } from "@/utils/workouts/build-week-split"
import { findWeekSplitDay } from "@/utils/workouts/find-week-split-day"

export const WorkoutSessionDetailScreen = () => {
  const {
    theme: { colors, sizes, spacing },
  } = useUnistyles()
  const insets = useSafeAreaInsets()
  const { id: sessionId, isNew } = useLocalSearchParams<{
    id: string
    isNew?: string
  }>()
  const session = useWorkoutSessionDetail(sessionId)
  const planDays = useWorkoutPlanDays(session?.workoutPlanId ?? "")
  const streak = useWorkoutStreak()
  const isNewSession = isNew === "true"

  const workoutDays = planDays.data ?? []
  const letter =
    findWeekSplitDay(buildWeekSplit(workoutDays), session?.workoutDayId)
      ?.letter ?? null

  const openShare = () => {
    if (!session) return

    router.navigate({
      pathname: "/workout/share/[id]",
      params: { id: session.id },
    })
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.surface.background }}>
      <BackHeader
        title={isNewSession ? "Resumo do treino" : "Detalhes do treino"}
        onBack={() => router.back()}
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
              onPress={openShare}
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
                  streakDays={streak.currentStreakInDays}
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
              onPress={openShare}
            />
            <Button
              label="Agora não"
              variant="ghost"
              fullWidth
              onPress={() => router.back()}
            />
          </View>
        </StickyFooter>
      ) : null}
    </View>
  )
}

export default WorkoutSessionDetailScreen
