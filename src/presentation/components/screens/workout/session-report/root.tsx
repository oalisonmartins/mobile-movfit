import type { ReactNode } from "react"
import type { WorkoutSession } from "@/domain/types/workout-session"
import { useSetTypeOptions } from "@/presentation/hooks/use-set-type-options"
import { useWorkoutHistory } from "@/presentation/hooks/use-workout-history"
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
