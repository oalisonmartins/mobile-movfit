import type { ReactNode } from "react"
import { useSetTypeOptions } from "@/hooks/use-set-type-options"
import { useWorkoutHistory } from "@/hooks/use-workout-history"
import type { WorkoutSession } from "@/types/workout-session"
import { SessionReportContext } from "./context"

interface RootProps {
  children: ReactNode
  session: WorkoutSession
}

export const Root = ({ children, session }: RootProps) => {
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
