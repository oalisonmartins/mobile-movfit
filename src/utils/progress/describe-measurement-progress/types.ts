import { BodyMeasurementSite } from "@/domain/enums/body-measurement"
import { Goal } from "@/domain/enums/profile"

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
