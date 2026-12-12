import { createContext, useContext } from "react"
import type { SetTypeOption } from "@/domain/types/set-type"
import type { WorkoutSession } from "@/domain/types/workout-session"

interface SessionReportContextValue {
  session: WorkoutSession
  sessions: WorkoutSession[]
  setTypeOptions: SetTypeOption[]
}

export const SessionReportContext =
  createContext<SessionReportContextValue | null>(null)

export const useSessionReport = () => {
  const context = useContext(SessionReportContext)

  if (!context) {
    throw new Error("useSessionReport must be used within SessionReport.Root")
  }

  return context
}
