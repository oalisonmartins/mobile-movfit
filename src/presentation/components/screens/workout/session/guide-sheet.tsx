import { BookOpen } from "lucide-react-native"
import { BottomSheet } from "@/presentation/components/shared/bottom-sheet"
import { EmptyState } from "@/presentation/components/shared/feedback"
import { useWorkoutSession } from "./context"

export const GuideSheet = () => {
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
