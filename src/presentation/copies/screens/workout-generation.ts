import type { SplitDayType } from "@/application/adapters/workout"

const WORKOUT_GENERATION_COPY = {
  title: "Montando seu plano",
  description:
    "Um treino feito para você, com base no seu nível, rotina e objetivo.",
  steps: [
    "Analisando seu nível e objetivo…",
    "Distribuindo o volume semanal…",
    "Escolhendo os exercícios…",
  ],
  describeStep: (current: number, total: number) => {
    return `Etapa ${current} de ${total}`
  },
  splitDays: {
    FULL_BODY: "Corpo inteiro",
    UPPER: "Superiores",
    LOWER: "Inferiores",
    PUSH: "Empurrar",
    PULL: "Puxar",
    LEGS: "Pernas",
  } satisfies Record<SplitDayType, string>,
} as const

export { WORKOUT_GENERATION_COPY }
