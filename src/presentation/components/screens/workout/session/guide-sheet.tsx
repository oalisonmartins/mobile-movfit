import { BookOpen } from "lucide-react-native"
import { useWorkoutSession } from "@/presentation/hooks/components/use-workout-session"
import { BottomSheet } from "@/shared/components/bottom-sheet"
import { EmptyState } from "@/shared/components/feedback"

export function GuideSheet() {
  const { exercise, isGuideOpen, closeGuide } = useWorkoutSession()

  return (
    <BottomSheet
      isVisible={isGuideOpen}
      onClose={closeGuide}
      title="Orientações"
      description={exercise.name}
    >
      <EmptyState
        variant="inline"
        icon={BookOpen}
        title="As orientações de execução deste exercício chegam em breve."
      />
    </BottomSheet>
  )
}
