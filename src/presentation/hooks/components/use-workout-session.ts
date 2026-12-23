import { useContext } from "react"
import { WorkoutSessionContext } from "@/presentation/components/screens/workout/session/context"

export function useWorkoutSession() {
  const context = useContext(WorkoutSessionContext)

  if (!context) {
    throw new Error("useWorkoutSession must be used within WorkoutSession.Root")
  }

  return context
}
