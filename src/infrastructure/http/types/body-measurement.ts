import type {
  BodyMeasurementLog,
  BodyMeasurementsEvolution,
} from "@/shared/contracts/body-measurement"

export interface BodyMeasurementLogResponse {
  bodyMeasurementLog: BodyMeasurementLog
}

export interface BodyMeasurementEvolutionResponse {
  bodyMeasurementEvolution: BodyMeasurementsEvolution
}
