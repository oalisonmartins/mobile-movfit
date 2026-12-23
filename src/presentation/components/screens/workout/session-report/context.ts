import { createContext } from "react"
import type { SetTypeOption, WorkoutSession } from "@/shared/contracts/workout"

interface SessionReportContextValue {
  session: WorkoutSession
  sessions: WorkoutSession[]
  setTypeOptions: SetTypeOption[]
}

export const SessionReportContext =
  createContext<SessionReportContextValue | null>(null)
