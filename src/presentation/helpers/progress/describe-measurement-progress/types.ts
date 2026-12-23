import { BodyMeasurementSite } from "@/application/adapters/body-measurement"
import { Goal } from "@/application/adapters/profile"

export type MeasurementChange = {
  site: BodyMeasurementSite
  difference: number
}

export type DescribeMeasurementProgressInput = {
  goal?: Goal
  changes: MeasurementChange[]
}

export type MeasurementProgressDescription = {
  hasProgress: boolean
  message: string
}
