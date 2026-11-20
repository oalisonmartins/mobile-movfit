import type { ReactNode } from "react"
import { useSetTypeOptions } from "@/hooks/use-set-type-options"
import { useWorkoutHistory } from "@/hooks/use-workout-history"
import type { WorkoutSession } from "@/types/workout-session"
import { SessionReportContext } from "./context"

type Props = {
  session: WorkoutSession
  children: ReactNode
}

export const Root = ({ session, children }: Props) => {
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
