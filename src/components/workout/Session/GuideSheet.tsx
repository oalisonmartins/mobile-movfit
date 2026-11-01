import { BookOpen } from "lucide-react-native"
import { BottomSheet } from "@/components/BottomSheet"
import { EmptyState } from "@/components/Feedback"
import { useWorkoutSession } from "./context"

export const GuideSheet = () => {
  const { exercise, isGuideOpen, closeGuide } = useWorkoutSession()

  return (
    <BottomSheet visible={isGuideOpen} onClose={closeGuide} title="Orientações" description={exercise.name}>
      <EmptyState
        variant="inline"
        icon={BookOpen}
        title="As orientações de execução deste exercício chegam em breve."
      />
    </BottomSheet>
  )
}
