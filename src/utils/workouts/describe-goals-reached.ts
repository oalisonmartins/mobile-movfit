import { GROUP_WORDS } from "@/constants/workout/volume/goals-reached"
import { WEEKLY_SETS_RANGE } from "@/constants/workout-volume"
import type { EmphasizedMuscle } from "@/domain/enums/workout"
import { capitalize } from "../capitalize"
import { describeMuscles } from "./describe-muscles"

export const describeGoalsReached = (muscles: EmphasizedMuscle[]) => {
  if (muscles.length === 0) {
    return null
  }

  const names = describeMuscles(muscles)
  const isSingle = muscles.length === 1

  // biome-ignore format: ternário legível
  const subject = isSingle
    ? names
    : (GROUP_WORDS[muscles.length] ?? `os ${muscles.length}`)

  // biome-ignore format: ternário legível
  const reachVerb = isSingle
    ? "bate"
    : "batem"

  // biome-ignore format: ternário legível
  const passVerb = isSingle
    ? "passa"
    : "passam"

  return {
    title: `${capitalize(names)} ${reachVerb} a meta`,
    description: `Concluindo este treino, ${subject} ${passVerb} de ${WEEKLY_SETS_RANGE.min} séries na semana.`,
  }
}
