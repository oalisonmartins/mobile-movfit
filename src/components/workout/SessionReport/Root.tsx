import type { ReactNode } from "react"
import { useSetTypeOptions } from "@/hooks/use-set-type-options"
import { useWorkoutHistory } from "@/hooks/use-workout-history"
import type { WorkoutSession } from "@/types/workout-session"
import { SessionReportContext } from "./context"

interface RootProps {
  session: WorkoutSession
  children: ReactNode
}

export const Root = ({ session, children }: RootProps) => {
  const sessions = useWorkoutHistory()
  const setTypeOptions = useSetTypeOptions()

  return (
    <SessionReportContext.Provider value={{ session, sessions, setTypeOptions }}>
      {children}
    </SessionReportContext.Provider>
  )
}
