import {
  ExerciseProgression,
  ProgressionRule,
} from "@/domain/types/progression"

export const buildStart = (
  rule: ProgressionRule,
  isBodyweight: boolean,
): ExerciseProgression => {
  // biome-ignore format: ternário legível
  const title = isBodyweight
    ? "Teste suas repetições"
    : "Encontre sua carga"

  // biome-ignore format: ternário legível
  const description = isBodyweight
    ? `Faça de ${rule.minReps} a ${rule.maxReps} repetições com boa técnica, deixando ${rule.targetRepsInReserve} de sobra.`
    : `Escolha uma carga que permita de ${rule.minReps} a ${rule.maxReps} repetições, deixando ${rule.targetRepsInReserve} de sobra.`

  return {
    action: "start",
    title,
    description,
    target: {
      weightInKg: null,
      reps: rule.minReps,
    },
    variationName: null,
  }
}
