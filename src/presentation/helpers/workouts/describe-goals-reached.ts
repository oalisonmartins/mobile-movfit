import type { EmphasizedMuscle } from "@/application/adapters/workout"
import { WEEKLY_SETS_RANGE } from "@/application/adapters/workout"
import { GROUP_WORDS } from "@/presentation/constants/workout/volume/goals-reached"
import { capitalize } from "@/shared/helpers/capitalize"
import { describeMuscles } from "./describe-muscles"

export function describeGoalsReached(muscles: EmphasizedMuscle[]) {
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
