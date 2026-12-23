const WORKOUT_PLAN_EDITOR_COPY = {
  newTitle: "Novo plano",
  editTitle: "Editar plano",
  cancel: "Cancelar",
  guide: "Como funciona o treino",
  nameLabel: "Nome do plano",
  namePlaceholder: "Ex.: Meu plano",
  defaultName: "Meu plano",
  days: "Dias de treino",
  describeDaysHint: (count: number) => {
    return `${count} por semana · toque para ligar ou desligar`
  },
  daysLabel: "Dias de treino da semana",
  workouts: "Treinos",
  describeDefaultDayName: (letter: string) => {
    return `Treino ${letter}`
  },
  describeWorkoutMeta: (day: string, exercises: number, sets: number) => {
    return `${day} · ${exercises} ${exercises === 1 ? "exercício" : "exercícios"} · ${sets} ${sets === 1 ? "série" : "séries"}`
  },
  describeWorkoutLabel: (letter: string, name: string, meta: string) => {
    return `Treino ${letter}, ${name}, ${meta}`
  },
  noWorkouts: "Ligue ao menos um dia para montar os treinos.",
  mode: "Modo",
  modeLabel: "Modo do plano",
  modes: {
    BASIC: "Básico",
    ADVANCED: "Avançado",
  },
  modeHint: {
    BASIC: "Só o número de séries, todas válidas.",
    ADVANCED: "Cada série com o seu tipo: aquecimento, preparatória, válida.",
  },
  submitNew: "Salvar plano",
  submitEdit: "Salvar alterações",
  created: "Plano de treino criado",
  updated: "Plano de treino atualizado",
  reviewFields: "Revise os campos destacados",
  setTypesError: "Não foi possível carregar os tipos de série. Tente de novo.",
  noActivePlan: "Você não tem um plano de treino ativo para editar",
  day: {
    describeTitle: (letter: string, day: string) => {
      return `Treino ${letter} · ${day.toLowerCase()}`
    },
    restTitle: "Descanso",
    back: "Voltar",
    nameLabel: "Nome do treino",
    namePlaceholder: "Ex.: Peito e tríceps",
    typeLabel: "Tipo do dia",
    workout: "Dia de treino",
    rest: "Descanso",
    restDescription:
      "Neste dia não há treino. Mude para dia de treino para montar os exercícios.",
    exercises: "Exercícios",
    describeSummary: (sets: number, minutes: number) => {
      return `${sets} ${sets === 1 ? "série" : "séries"} · cerca de ${minutes} min`
    },
    describeExerciseMeta: (
      sets: number,
      minimum: string,
      maximum: string,
      repsInReserve: string,
    ) => {
      return [
        `${sets} ${sets === 1 ? "série" : "séries"}`,
        minimum === maximum
          ? `${minimum} reps`
          : `${minimum} a ${maximum} reps`,
        repsInReserve ? `RIR ${repsInReserve}` : null,
      ]
        .filter(Boolean)
        .join(" · ")
    },
    describeReorder: (name: string) => {
      return `Reordenar ${name}`
    },
    noExercises: "Nenhum exercício ainda.",
    addExercise: "Adicionar exercício",
    done: "Pronto",
    missingDraft: "Abra o plano de novo para editar este treino.",
    suggestionsTitle: "Sugestões para este treino",
    suggestionsDescription:
      "Exercícios para chegar ao volume semanal recomendado para cada músculo.",
    describeSuggestionReason: (
      muscle: string,
      sets: number,
      target: number,
    ) => {
      return `${muscle}: ${sets} de ${target} séries na semana`
    },
    describeAddSuggestion: (name: string) => {
      return `Adicionar ${name}`
    },
    describeRejectSuggestion: (name: string) => {
      return `Rejeitar sugestão ${name} e não sugerir mais`
    },
    describeRejected: (name: string) => {
      return `${name} não será mais sugerido. Dá para desfazer nas preferências de treino.`
    },
  },
  picker: {
    title: "Adicionar exercício",
    close: "Fechar",
    searchPlaceholder: "Supino, agachamento, remada…",
    searchLabel: "Buscar exercício",
    filterLabel: "Filtrar por músculo",
    allMuscles: "Todos",
    popular: "Exercícios populares",
    describeSearchResults: (term: string) => {
      return `Resultados para “${term}”`
    },
    describeMuscleResults: (muscle: string, count: number) => {
      return `${muscle} · ${count} ${count === 1 ? "exercício" : "exercícios"}`
    },
    wholeBody: "Corpo todo",
    describeMeta: (muscle: string, isBodyweight: boolean) => {
      return `${muscle} · ${isBodyweight ? "peso corporal" : "com carga"}`
    },
    inPlan: "No treino",
    noResults: "Nenhum exercício encontrado",
    noResultsHint: "Tente outro termo ou outro músculo.",
    selectExercises: "Selecione os exercícios",
    describeSubmit: (count: number) => {
      return `Adicionar ${count} ${count === 1 ? "exercício" : "exercícios"}`
    },
  },
  exercise: {
    back: "Voltar",
    remove: "Remover do treino",
    describeMeta: (muscle: string, loadType: string) => {
      return `${muscle} · ${loadType}`
    },
    wholeBody: "Corpo todo",
    loadTypeLabel: "Tipo de carga",
    weighted: "Com carga",
    bodyweight: "Peso corporal",
    sets: "Séries",
    setsHint: "toque para mudar o tipo",
    setsCount: "Número de séries",
    setsCountHint: "todas válidas",
    noProgression: "não conta na progressão",
    describeReorderSet: (label: string) => {
      return `Reordenar série ${label}`
    },
    describeSetLabel: (label: string, type: string) => {
      return `Série ${label}, ${type}`
    },
    addSet: "Adicionar série",
    targets: "Metas para as séries válidas",
    reps: "Repetições",
    repsHint: "faixa mínima e máxima",
    repsSeparator: "a",
    minReps: "mínimo de repetições",
    maxReps: "máximo de repetições",
    repsError: "O mínimo passa do máximo",
    repsInReserve: "RIR alvo",
    repsInReserveHint: "ideal entre 1 e 3",
    rest: "Descanso",
    restHint: "entre séries",
    weightIncrement: "Aumento de carga",
    ballastIncrement: "Aumento de lastro",
    describeWeightIncrementHint: (maxReps: string) => {
      return `quando bater ${maxReps} reps em todas`
    },
    done: "Pronto",
    missing: "Este exercício não está mais no treino.",
    describeSetTypeTitle: (label: string) => {
      return `Tipo da série ${label}`
    },
    removeSet: "Remover série",
    removeTitle: "Remover do treino?",
    describeRemoveDescription: (name: string) => {
      return `${name} sai deste treino. Você pode adicionar de novo depois.`
    },
    removeConfirm: "Remover",
  },
  discard: {
    title: "Descartar alterações?",
    description: "O que você mudou neste plano será perdido.",
    confirm: "Descartar",
  },
} as const

export { WORKOUT_PLAN_EDITOR_COPY }
