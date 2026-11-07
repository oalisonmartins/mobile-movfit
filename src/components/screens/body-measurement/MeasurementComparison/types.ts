import type { BodyMeasurementSite } from "@/enums/body-measurement"

export interface MeasurementComparisonSeries {
  site: BodyMeasurementSite
  label: string
  color: string
  valuesInCm: (number | null)[]
  variationsInCm: (number | null)[]
}
