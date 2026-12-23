const WORKOUT_GUIDE_COPY = {
  title: "Como funciona o treino",
  setTypes: {
    title: "1 · Tipos de série",
    description:
      "Você define no plano. Só as que contam entram no volume e na progressão.",
    counted: "conta na progressão",
    reference: "só para consulta",
  },
  repsInReserve: {
    title: "2 · RIR",
    description:
      "Quantas repetições ainda sairiam ao terminar a série. Mire entre 1 e 3.",
    idealRange: "faixa ideal",
  },
  progression: {
    title: "3 · Progressão",
    description:
      "Bateu o topo da faixa em todas as séries válidas? O próximo treino sugere mais carga.",
    describeReps: (reps: number) => {
      return `${reps} reps`
    },
    next: "no próximo",
    describeLabel: (increment: string) => {
      return `Exemplo: 8, 9 e 10 repetições, topo da faixa. No próximo treino, mais ${increment}.`
    },
  },
  confirm: "Entendi",
} as const

export { WORKOUT_GUIDE_COPY }
