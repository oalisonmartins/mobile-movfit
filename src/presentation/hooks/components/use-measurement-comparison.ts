import { useContext } from "react"
import { MeasurementComparisonContext } from "@/presentation/components/screens/body-measurement/measurement-comparison/context"

export function useMeasurementComparison() {
  const context = useContext(MeasurementComparisonContext)

  if (!context) {
    throw new Error(
      "useMeasurementComparison must be used within MeasurementComparison.Root",
    )
  }

  return context
}
