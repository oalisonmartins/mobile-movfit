import type { BodyMeasurementSite } from "@/shared/enums/body-measurement"

export interface GetBodyMeasurementsEvolutionInput {
  sites: BodyMeasurementSite[]
  from?: string
}
