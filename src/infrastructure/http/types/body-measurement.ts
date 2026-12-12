import type { BodyMeasurementSite } from "@/domain/enums/body-measurement"
import type {
  BodyMeasurementLog,
  BodyMeasurementsEvolution,
} from "@/domain/types/body-measurement"

export interface BodyMeasurementLogResponse {
  bodyMeasurementLog: BodyMeasurementLog
}

export interface BodyMeasurementEvolutionResponse {
  bodyMeasurementEvolution: BodyMeasurementsEvolution
}

export interface GetBodyMeasurementsEvolutionInput {
  sites: BodyMeasurementSite[]
  from?: string
}
