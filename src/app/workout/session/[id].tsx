import { router, useLocalSearchParams } from "expo-router"
import { History } from "lucide-react-native"
import { ScrollView, View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { useUnistyles } from "react-native-unistyles"
import { Button } from "@/components/common/Button"
import { EmptyState } from "@/components/common/Feedback"
import { BackHeader, StickyFooter } from "@/components/common/Layout"
import { SessionReport } from "@/components/screens/workout/SessionReport"
import { useWorkoutSessionDetail } from "@/hooks/use-workout-session-detail"

export const WorkoutSessionDetailScreen = () => {
  const {
    theme: { colors, sizes },
  } = useUnistyles()
  const insets = useSafeAreaInsets()
  const { id: sessionId, isNew } = useLocalSearchParams<{
    id: string
    isNew?: string
  }>()
  const session = useWorkoutSessionDetail(sessionId)
  const isNewSession = isNew === "true"

  return (
    <View style={{ flex: 1, backgroundColor: colors.surface.background }}>
      <BackHeader
        title={isNewSession ? "Resumo do treino" : "Detalhes do treino"}
        onBack={() => router.back()}
      />
      {session ? (
        <SessionReport.Root session={session}>
          <ScrollView
            contentContainerStyle={{
              padding: sizes.screen.paddingX,
              gap: sizes.screen.sectionGap,
              paddingBottom:
                (isNewSession
                  ? sizes.screen.contentBottomWithFooter
                  : sizes.screen.paddingX) + insets.bottom,
            }}
          >
            <SessionReport.Summary isNew={isNewSession} />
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
      {isNewSession ? (
        <StickyFooter>
          <Button
            label="Fechar resumo"
            onPress={() => router.back()}
            style={{ flex: 1 }}
          />
        </StickyFooter>
      ) : null}
    </View>
  )
}

export default WorkoutSessionDetailScreen
