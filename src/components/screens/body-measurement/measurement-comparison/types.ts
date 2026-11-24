import type { BodyMeasurementSite } from "@/enums/body-measurement"

export interface MeasurementComparisonSeries {
  site: BodyMeasurementSite
  label: string
  color: string
  unit: string
  values: (number | null)[]
  variations: (number | null)[]
}
