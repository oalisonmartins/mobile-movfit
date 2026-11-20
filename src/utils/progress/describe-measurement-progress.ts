import type { BodyMeasurementSite } from "@/enums/body-measurement"
import type { Goal } from "@/enums/profile"
import { getDeltaTone } from "./get-delta-tone"

interface MeasurementChange {
  site: BodyMeasurementSite
  difference: number
}

interface DescribeMeasurementProgressInput {
  goal?: Goal
  changes: MeasurementChange[]
}

export interface MeasurementProgressDescription {
  hasProgress: boolean
  message: string
}

const GOAL_PHRASES: Record<Exclude<Goal, "MAINTENANCE">, string> = {
  LOSE_FAT: "perder gordura",
  GAIN_MUSCLE: "ganhar massa muscular",
  RECOMPOSITION: "recomposição corporal",
}

export const describeMeasurementProgress = ({
  goal,
  changes,
}: DescribeMeasurementProgressInput): MeasurementProgressDescription | null => {
  if (!changes.length || !goal || goal === "MAINTENANCE") return null

  const goalPhrase = GOAL_PHRASES[goal]
  const progressCount = changes.filter(
    change =>
      getDeltaTone({
        goal,
        difference: change.difference,
        kind: "measurement",
        site: change.site,
      }) === "success",
  ).length

  if (progressCount === 0) {
    return {
      hasProgress: false,
      message: `Nenhuma avançou no objetivo de ${goalPhrase} ainda.`,
    }
  }

  if (progressCount === changes.length) {
    const subject = changes.length === 1 ? "Avançou" : "Todas avançaram"

    return {
      hasProgress: true,
      message: `${subject} no objetivo de ${goalPhrase}.`,
    }
  }

  const verb = progressCount === 1 ? "avançou" : "avançaram"

  return {
    hasProgress: true,
    message: `${progressCount} de ${changes.length} ${verb} no objetivo de ${goalPhrase}.`,
  }
}
