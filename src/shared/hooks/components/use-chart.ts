import { useContext } from "react"
import { ChartContext } from "@/shared/components/charts/chart/context"

export function useChart() {
  const context = useContext(ChartContext)

  if (!context) {
    throw new Error("useChart must be used within Chart.Root")
  }

  return context
}
