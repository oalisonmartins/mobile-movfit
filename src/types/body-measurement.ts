import type { BodyMeasurementSite } from "@/enums/body-measurement"
import type { EmphasizedMuscle } from "@/enums/workout"

export interface BodyMeasurement {
  id: string
  site: BodyMeasurementSite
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
  measurements?: {
    site: BodyMeasurementSite
    valueInCm: number
  }[]
}

export interface SuggestedMuscles {
  suggestedMuscles: EmphasizedMuscle[]
  availableSites: BodyMeasurementSite[]
}

export interface BodyMeasurementSiteEvolution {
  site: BodyMeasurementSite
  totalMeasurements: number
  summary: {
    initialValueInCm: number
    currentValueInCm: number
    differenceInCm: number
    differenceInPercentage: number
  } | null
  history: {
    id: string
    date: string
    valueInCm: number
  }[]
}

export interface BodyMeasurementsEvolution {
  totalSites: number
  sites: BodyMeasurementSiteEvolution[]
}
