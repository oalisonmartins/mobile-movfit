import type { ReactNode } from "react"
import { useSetTypeOptions } from "@/presentation/hooks/use-set-type-options"
import { useWorkoutHistory } from "@/presentation/hooks/use-workout-history"
import type { WorkoutSession } from "@/shared/contracts/workout"
import { SessionReportContext } from "./context"

interface RootProps {
  children: ReactNode
  session: WorkoutSession
}

export function Root({ children, session }: RootProps) {
  const sessions = useWorkoutHistory()
  const setTypeOptions = useSetTypeOptions()

  return (
    <SessionReportContext.Provider
      value={{ session, sessions, setTypeOptions }}
    >
      {children}
    </SessionReportContext.Provider>
  )
}
