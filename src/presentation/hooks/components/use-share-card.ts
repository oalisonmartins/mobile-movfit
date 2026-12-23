import { useContext } from "react"
import { ShareCardContext } from "@/presentation/components/screens/workout/share-card/context"

export function useShareCard() {
  const context = useContext(ShareCardContext)

  if (!context) {
    throw new Error("useShareCard must be used within WorkoutShareCard.Root")
  }

  return context
}
