import { router } from "expo-router"
import { History } from "lucide-react-native"
import { ScrollView, View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { EmptyState } from "@/components/Feedback"
import { BackHeader } from "@/components/Layout"
import { Panel } from "@/components/Panel"
import { SessionHistoryItem } from "@/components/workout/SessionHistoryItem"
import { useTheme } from "@/contexts/theme"
import { useWorkoutHistory } from "@/hooks/use-workout-history"

export default function WorkoutHistoryScreen() {
  const { colors, sizes } = useTheme()
  const insets = useSafeAreaInsets()
  const sessions = useWorkoutHistory()

  return (
    <View style={{ flex: 1, backgroundColor: colors.surface.background }}>
      <BackHeader title="Histórico de treinos" onBack={() => router.back()} />
      <ScrollView
        contentContainerStyle={{
          padding: sizes.screen.paddingX,
          gap: sizes.screen.sectionGap,
          paddingBottom: sizes.screen.paddingX + insets.bottom,
        }}
      >
        <Panel.Root>
          {sessions.length === 0 ? (
            <EmptyState variant="inline" icon={History} title="Seus treinos concluídos vão aparecer aqui" />
          ) : (
            <View>
              {sessions.map((session, index) => (
                <SessionHistoryItem key={session.id} session={session} isFirst={index === 0} />
              ))}
            </View>
          )}
        </Panel.Root>
      </ScrollView>
    </View>
  )
}
