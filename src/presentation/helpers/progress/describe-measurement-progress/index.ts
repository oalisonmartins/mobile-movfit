import { getDeltaTone } from "@/application/adapters/progress"
import { GOAL_PHRASES } from "@/presentation/constants/progress/goals"
import {
  DescribeMeasurementProgressInput,
  MeasurementProgressDescription,
} from "./types"

export function describeMeasurementProgress({
  goal,
  changes,
}: DescribeMeasurementProgressInput): MeasurementProgressDescription | null {
  if (!changes.length || !goal || goal === "MAINTENANCE") {
    return null
  }

  const goalPhrase = GOAL_PHRASES[goal]
  const progressCount = changes.filter(change => {
    return (
      getDeltaTone({
        goal,
        difference: change.difference,
        kind: "measurement",
        site: change.site,
      }) === "success"
    )
  }).length

  if (progressCount === 0) {
    return {
      hasProgress: false,
      message: `Nenhuma avançou no objetivo de ${goalPhrase} ainda.`,
    }
  }

  if (progressCount === changes.length) {
    // biome-ignore format: ternário legível
    const subject = changes.length === 1
      ? "Avançou"
      : "Todas avançaram"

    return {
      hasProgress: true,
      message: `${subject} no objetivo de ${goalPhrase}.`,
    }
  }

  // biome-ignore format: ternário legível
  const verb = progressCount === 1
    ? "avançou"
    : "avançaram"

  return {
    hasProgress: true,
    message: `${progressCount} de ${changes.length} ${verb} no objetivo de ${goalPhrase}.`,
  }
}
