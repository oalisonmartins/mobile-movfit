import { EmphasizedMuscle } from "@/enums/workout"

export interface BodyMeasurement {
  id: string
  muscle: EmphasizedMuscle
  valueInCm: number
}

export interface BodyMeasurementLog {
  id: string
  userId: string
  date: string
  totalMeasurements: number
  measurements: BodyMeasurement[]
}

export interface CreateBodyMeasurementLogInput {
  date?: string
  measurements?: { muscle: EmphasizedMuscle; valueInCm: number }[]
}

export interface SuggestedMuscles {
  suggestedMuscles: EmphasizedMuscle[]
  availableMuscles: EmphasizedMuscle[]
}

export interface MuscleEvolution {
  muscle: EmphasizedMuscle
  totalMeasurements: number
  summary: {
    initialValueInCm: number
    currentValueInCm: number
    differenceInCm: number
    differenceInPercentage: number
  } | null
  history: { id: string; date: string; valueInCm: number }[]
}

export interface BodyMeasurementEvolution {
  totalMuscles: number
  muscles: MuscleEvolution[]
}
