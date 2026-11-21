const WORKOUT_EXECUTION_COPY = {
  title: "Treino",
  notFound: "Treino não encontrado",
  notFoundDescription: "Esse dia não tem exercícios no plano ativo.",
  needOneSet: "Conclua ao menos uma série para salvar o treino",
  header: {
    leave: "Sair do treino",
    exercises: "Exercícios do treino",
    describeElapsed: (minutes: number, seconds: number) =>
      `Tempo de treino ${minutes} ${minutes === 1 ? "minuto" : "minutos"} e ${seconds} ${seconds === 1 ? "segundo" : "segundos"}`,
    describeProgress: (done: number, total: number) =>
      `${done} de ${total} exercícios concluídos`,
  },
  exercise: {
    describePosition: (
      exercise: number,
      exercises: number,
      doneSets: number,
      sets: number,
    ) =>
      `Exercício ${exercise} de ${exercises} · ${doneSets} de ${sets} ${sets === 1 ? "série" : "séries"}`,
    guide: "Orientações de execução",
  },
  grid: {
    set: "Série",
    reps: "Reps",
    addSet: "Adicionar série",
    addDetails: "Adicionar RIR ou nota",
    describeReorder: (label: string) => `Reordenar série ${label}`,
    describeType: (label: string, type: string, canChange: boolean) =>
      `Série ${label}, tipo ${type}${canChange ? ". Alterar tipo" : ""}`,
    describeWeight: (label: string, unit: string) =>
      `Carga da série ${label} em ${unit}`,
    describeReps: (label: string) => `Repetições da série ${label}`,
    describeComplete: (label: string) => `Concluir série ${label}`,
    describeEditDetails: (label: string, details: string) =>
      `Editar RIR e nota da série ${label}: ${details}`,
    describeAddDetails: (label: string) =>
      `Adicionar RIR ou nota na série ${label}`,
    missingReps: "Informe as repetições da série",
  },
  rest: {
    title: "Descanso",
    describeNext: (label: string) => `Descanso · próxima: série ${label}`,
    describeRemaining: (seconds: number) =>
      `Descanso, faltam ${seconds} segundos`,
    describeExtend: (seconds: number) => `+${seconds} s`,
    describeExtendLabel: (seconds: number) => `Adicionar ${seconds} segundos`,
    skip: "Pular",
    skipLabel: "Pular descanso",
    done: "Descanso concluído",
    describeNextSet: (label: string, exercise: string, last: string | null) =>
      `Próxima: série ${label} · ${exercise}${last ? ` · última vez ${last}` : ""}`,
    allDone: "Todas as séries foram concluídas",
    close: "Fechar aviso de descanso",
    goToNext: "Ir para a próxima série",
  },
  details: {
    describeTitle: (label: string) => `Série ${label}`,
    describeDialog: (label: string) => `Série ${label}: RIR e nota`,
    describeDescription: (exercise: string, performance: string | null) =>
      performance ? `${exercise} · ${performance}` : exercise,
    close: "Fechar",
    repsInReserveTitle: "Quantas repetições ainda caberiam?",
    repsInReserveHint:
      "RIR: repetições na reserva. Nas séries válidas, o ideal costuma ficar entre 1 e 3.",
    repsInReserveLabel: "Repetições na reserva",
    describeOption: (value: string, caption: string) =>
      `RIR ${value}${caption ? `, ${caption}` : ""}`,
    idealRange: "faixa ideal",
    noteTitle: "Nota da série",
    notePlaceholder: "Como foi esta série?",
    describeCount: (count: number, maximum: number) => `${count}/${maximum}`,
    describeSuggestion: (suggestion: string) => `+ ${suggestion}`,
    suggestions: [
      "Pegada fechada",
      "Com pausa",
      "Senti dor",
      "Técnica a melhorar",
    ],
    save: "Salvar",
    remove: "Remover série",
  },
  setType: {
    title: "Tipo da série",
    describeTitle: (label: string) => `Tipo da série ${label}`,
    describeDescription: (exercise: string) =>
      `${exercise} · série adicionada hoje`,
    plannedNote: "Séries que vieram do plano mantêm o tipo definido nele.",
  },
  footer: {
    previous: "Exercício anterior",
    next: "Próximo exercício",
    finish: "Concluir treino",
  },
  target: {
    title: "Meta de hoje",
    describeLabel: (headline: string, difference: string | null) =>
      `Meta de hoje: ${headline}${difference ? `, ${difference}` : ""}`,
    describeDifference: (value: number, unit: string) =>
      `${value > 0 ? "mais" : "menos"} ${Math.abs(value)} ${unit}`,
    collapseHint: "Toque para recolher",
    expandHint: "Toque para ver o motivo e as últimas sessões",
    firstTime: "Primeira vez neste exercício.",
  },
} as const

export { WORKOUT_EXECUTION_COPY }
