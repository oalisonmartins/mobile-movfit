const WORKOUT_EXECUTION_COPY = {
  title: "Treino",
  notFound: "Treino não encontrado",
  notFoundDescription: "Esse dia não tem exercícios no plano ativo.",
  needOneSet: "Conclua ao menos uma série para salvar o treino",
  header: {
    leave: "Sair do treino",
    exercises: "Exercícios do treino",
    describeElapsed: (minutes: number, seconds: number) => {
      return `Tempo de treino ${minutes} ${minutes === 1 ? "minuto" : "minutos"} e ${seconds} ${seconds === 1 ? "segundo" : "segundos"}`
    },
    describeProgress: (done: number, total: number) => {
      return `${done} de ${total} exercícios concluídos`
    },
  },
  exercise: {
    describePosition: (
      exercise: number,
      exercises: number,
      doneSets: number,
      sets: number,
    ) => {
      return `Exercício ${exercise} de ${exercises} · ${doneSets} de ${sets} ${sets === 1 ? "série" : "séries"}`
    },
    guide: "Orientações de execução",
  },
  grid: {
    set: "Série",
    reps: "Reps",
    addSet: "Adicionar série",
    addDetails: "Adicionar RIR ou nota",
    describeReorder: (label: string) => {
      return `Reordenar série ${label}`
    },
    describeType: (label: string, type: string, canChange: boolean) => {
      return `Série ${label}, tipo ${type}${canChange ? ". Alterar tipo" : ""}`
    },
    describeWeight: (label: string, unit: string) => {
      return `Carga da série ${label} em ${unit}`
    },
    describeReps: (label: string) => {
      return `Repetições da série ${label}`
    },
    describeComplete: (label: string) => {
      return `Concluir série ${label}`
    },
    describeEditDetails: (label: string, details: string) => {
      return `Editar RIR e nota da série ${label}: ${details}`
    },
    describeAddDetails: (label: string) => {
      return `Adicionar RIR ou nota na série ${label}`
    },
    missingReps: "Informe as repetições da série",
  },
  rest: {
    title: "Descanso",
    describeNext: (label: string) => {
      return `Descanso · próxima: série ${label}`
    },
    describeRemaining: (seconds: number) => {
      return `Descanso, faltam ${seconds} segundos`
    },
    describeExtend: (seconds: number) => {
      return `+${seconds} s`
    },
    describeExtendLabel: (seconds: number) => {
      return `Adicionar ${seconds} segundos`
    },
    skip: "Pular",
    skipLabel: "Pular descanso",
    done: "Descanso concluído",
    describeNextSet: (label: string, exercise: string, last: string | null) => {
      return `Próxima: série ${label} · ${exercise}${last ? ` · última vez ${last}` : ""}`
    },
    allDone: "Todas as séries foram concluídas",
    close: "Fechar aviso de descanso",
    goToNext: "Ir para a próxima série",
  },
  details: {
    describeTitle: (label: string) => {
      return `Série ${label}`
    },
    describeDialog: (label: string) => {
      return `Série ${label}: RIR e nota`
    },
    describeDescription: (exercise: string, performance: string | null) => {
      return performance ? `${exercise} · ${performance}` : exercise
    },
    close: "Fechar",
    repsInReserveTitle: "Quantas repetições ainda caberiam?",
    repsInReserveHint:
      "RIR: repetições na reserva. Nas séries válidas, o ideal costuma ficar entre 1 e 3.",
    repsInReserveLabel: "Repetições na reserva",
    describeOption: (value: string, caption: string) => {
      return `RIR ${value}${caption ? `, ${caption}` : ""}`
    },
    idealRange: "faixa ideal",
    noteTitle: "Nota da série",
    notePlaceholder: "Como foi esta série?",
    describeCount: (count: number, maximum: number) => {
      return `${count}/${maximum}`
    },
    describeSuggestion: (suggestion: string) => {
      return `+ ${suggestion}`
    },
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
    describeTitle: (label: string) => {
      return `Tipo da série ${label}`
    },
    describeDescription: (exercise: string) => {
      return `${exercise} · série adicionada hoje`
    },
    plannedNote: "Séries que vieram do plano mantêm o tipo definido nele.",
  },
  exercises: {
    describeTitle: (name: string, count: number) => {
      return `${name} · ${count} ${count === 1 ? "exercício" : "exercícios"}`
    },
    description: "Toque para ir até um exercício ou arraste para mudar a ordem",
    close: "Fechar",
    comparedTo: "Comparado à última vez:",
    describeAbove: (count: number) => {
      return `${count} acima`
    },
    describeSame: (count: number) => {
      return `${count} ${count === 1 ? "igual" : "iguais"}`
    },
    describeBelow: (count: number) => {
      return `${count} abaixo`
    },
    describeSets: (done: number, total: number) => {
      return `${done}/${total} ${total === 1 ? "série" : "séries"}`
    },
    now: "agora",
    describeBefore: (summary: string) => {
      return `antes ${summary}`
    },
    firstTime: "primeira vez",
    describeReorder: (name: string) => {
      return `Reordenar ${name}`
    },
    describeLabel: (
      name: string,
      done: number,
      total: number,
      trend: string | null,
    ) => {
      return `${name}, ${done} de ${total} séries concluídas${trend ? `, ${trend}` : ""}`
    },
    trends: {
      up: "acima da última vez",
      same: "igual à última vez",
      down: "abaixo da última vez",
    },
  },
  leave: {
    title: "Sair do treino?",
    describeDescription: (name: string) => {
      return `Seu progresso fica salvo e você pode continuar depois de onde parou. ${name} segue aberto no topo da aba Treino.`
    },
    confirm: "Sair e continuar depois",
    cancel: "Voltar ao treino",
    discard: "Descartar treino",
    describeTime: (time: string) => {
      return [time, " de treino"]
    },
    describeSets: (done: number, total: number) => {
      return [`${done} de ${total}`, " séries"]
    },
    describeExercises: (done: number, total: number) => {
      return [`${done} de ${total}`, " exercícios"]
    },
  },
  finish: {
    title: "Concluir o treino agora?",
    describePending: (count: number) => {
      return `${count} ${count === 1 ? "série ainda não foi concluída e não será salva" : "séries ainda não foram concluídas e não serão salvas"}.`
    },
    describeComplete: (count: number) => {
      return `Você registrou ${count === 1 ? "a série" : `as ${count} séries`} do treino. Depois de concluir, dá para ver o resumo e compartilhar.`
    },
    describeLeft: (count: number) => {
      return `${count === 1 ? "falta" : "faltam"} ${count}`
    },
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
    describeLabel: (headline: string, difference: string | null) => {
      return `Meta de hoje: ${headline}${difference ? `, ${difference}` : ""}`
    },
    describeDifference: (value: number, unit: string) => {
      return `${value > 0 ? "mais" : "menos"} ${Math.abs(value)} ${unit}`
    },
    collapseHint: "Toque para recolher",
    expandHint: "Toque para ver o motivo e as últimas sessões",
    firstTime: "Primeira vez neste exercício.",
  },
} as const

export { WORKOUT_EXECUTION_COPY }
