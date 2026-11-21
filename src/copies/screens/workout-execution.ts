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
  exercises: {
    describeTitle: (name: string, count: number) =>
      `${name} · ${count} ${count === 1 ? "exercício" : "exercícios"}`,
    description: "Toque para ir até um exercício ou arraste para mudar a ordem",
    close: "Fechar",
    comparedTo: "Comparado à última vez:",
    describeAbove: (count: number) => `${count} acima`,
    describeSame: (count: number) =>
      `${count} ${count === 1 ? "igual" : "iguais"}`,
    describeBelow: (count: number) => `${count} abaixo`,
    describeSets: (done: number, total: number) =>
      `${done}/${total} ${total === 1 ? "série" : "séries"}`,
    now: "agora",
    describeBefore: (summary: string) => `antes ${summary}`,
    firstTime: "primeira vez",
    describeReorder: (name: string) => `Reordenar ${name}`,
    describeLabel: (
      name: string,
      done: number,
      total: number,
      trend: string | null,
    ) =>
      `${name}, ${done} de ${total} séries concluídas${trend ? `, ${trend}` : ""}`,
    trends: {
      up: "acima da última vez",
      same: "igual à última vez",
      down: "abaixo da última vez",
    },
  },
  leave: {
    title: "Sair do treino?",
    describeDescription: (name: string) =>
      `Seu progresso fica salvo e você pode continuar depois de onde parou. ${name} segue aberto no topo da aba Treino.`,
    confirm: "Sair e continuar depois",
    cancel: "Voltar ao treino",
    discard: "Descartar treino",
    describeTime: (time: string) => [time, " de treino"],
    describeSets: (done: number, total: number) => [
      `${done} de ${total}`,
      " séries",
    ],
    describeExercises: (done: number, total: number) => [
      `${done} de ${total}`,
      " exercícios",
    ],
  },
  finish: {
    title: "Concluir o treino agora?",
    describePending: (count: number) =>
      `${count} ${count === 1 ? "série ainda não foi concluída e não será salva" : "séries ainda não foram concluídas e não serão salvas"}.`,
    describeComplete: (count: number) =>
      `Você registrou ${count === 1 ? "a série" : `as ${count} séries`} do treino. Depois de concluir, dá para ver o resumo e compartilhar.`,
    describeLeft: (count: number) =>
      `${count === 1 ? "falta" : "faltam"} ${count}`,
    confirm: "Concluir treino",
    cancel: "Continuar treinando",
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
