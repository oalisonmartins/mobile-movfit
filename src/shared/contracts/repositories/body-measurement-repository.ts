import type { GetBodyMeasurementsEvolutionInput } from "@/shared/contracts/inputs/body-measurement"
import type {
  BodyMeasurementLog,
  BodyMeasurementsEvolution,
  CreateBodyMeasurementLogInput,
  SuggestedMuscles,
} from "@/shared/types/body-measurement"

export interface BodyMeasurementRepository {
  createBodyMeasurementLog(
    input: CreateBodyMeasurementLogInput,
  ): Promise<BodyMeasurementLog>
  getBodyMeasurementsEvolution(
    input: GetBodyMeasurementsEvolutionInput,
  ): Promise<BodyMeasurementsEvolution>
  getLatestBodyMeasurementLog(): Promise<BodyMeasurementLog | null>
  getSuggestedMuscles(): Promise<SuggestedMuscles["suggestedMuscles"]>
}
