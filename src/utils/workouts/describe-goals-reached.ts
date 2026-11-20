import { WEEKLY_SETS_RANGE } from "@/constants/training-volume"
import type { EmphasizedMuscle } from "@/enums/workout"
import { capitalize } from "../capitalize"
import { describeMuscles } from "./describe-muscles"

const GROUP_WORDS: Record<number, string> = { 2: "os dois", 3: "os três" }

export const describeGoalsReached = (muscles: EmphasizedMuscle[]) => {
  if (muscles.length === 0) return null

  const names = describeMuscles(muscles)
  const isSingle = muscles.length === 1
  const subject = isSingle
    ? names
    : (GROUP_WORDS[muscles.length] ?? `os ${muscles.length}`)

  return {
    title: `${capitalize(names)} ${isSingle ? "bate" : "batem"} a meta`,
    description: `Concluindo este treino, ${subject} ${isSingle ? "passa" : "passam"} de ${WEEKLY_SETS_RANGE.min} séries na semana.`,
  }
}
