import { useContext } from "react"
import { SessionReportContext } from "@/presentation/components/screens/workout/session-report/context"

export function useSessionReport() {
  const context = useContext(SessionReportContext)

  if (!context) {
    throw new Error("useSessionReport must be used within SessionReport.Root")
  }

  return context
}
