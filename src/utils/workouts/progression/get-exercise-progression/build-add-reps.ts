import { ExerciseProgression } from "@/domain/types/progression"
import { describeLoad } from "./describe-load"
import { getTargetWeight } from "./get-target-weight"
import { ProgressionContext } from "./types"

export const buildAddReps = (
  context: ProgressionContext,
  isBodyweight: boolean,
): ExerciseProgression => {
  const { rule, last } = context

  const reps = Math.min(last.lowestReps + 1, rule.maxReps)
  const load = describeLoad(context, isBodyweight)

  // biome-ignore format: ternário legível
  const nextStep = isBodyweight
    ? "você avança de nível"
    : "a carga sobe"

  return {
    action: "add_reps",
    title: "Mais 1 repetição por série",
    description: `Mantenha ${load} e busque ${reps} repetições em cada série. Ao chegar a ${rule.maxReps} em todas, ${nextStep}.`,
    target: {
      weightInKg: getTargetWeight(last.topWeightInKg),
      reps,
    },
    variationName: null,
  }
}
