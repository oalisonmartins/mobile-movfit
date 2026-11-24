import { BodyMeasurementSite } from "@/enums/body-measurement"
import { Goal } from "@/enums/profile"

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
