const PROGRESS_COPY = {
  loading: "Carregando seu progresso",
  views: [
    { value: "weight", label: "Peso" },
    { value: "measurements", label: "Medidas" },
  ],
  tabsLabel: "Progresso",
  reminder: "Lembrete de pesagem",
  newMeasurement: "Nova medição",
  reminderSheet: {
    title: "Lembrete de pesagem",
    description:
      "Pesar sempre no mesmo dia da semana deixa a curva mais confiável.",
    toggle: "Ativar lembrete",
    weekDay: "Dia da semana",
    weekDayLabel: "Dia da semana do lembrete",
    weekDayLetters: {
      MONDAY: "S",
      TUESDAY: "T",
      WEDNESDAY: "Q",
      THURSDAY: "Q",
      FRIDAY: "S",
      SATURDAY: "S",
      SUNDAY: "D",
    },
    frequency: "A cada 2 semanas",
    describeNext: (dates: string[]) => {
      return `Próximos: ${dates.join(" e ")}`
    },
    save: "Salvar lembrete",
    saved: "Lembrete de pesagem salvo",
    disabled: "Lembrete desativado",
    scheduleError: "Não foi possível agendar o lembrete de pesagem",
    permissionDenied:
      "Permita as notificações do Movfit para receber o lembrete",
  },
  weight: {
    lastSevenDays: "nos últimos 7 dias",
    noRecentChange: "sem variação nos últimos 7 dias",
    describeGoal: (goal: string, remaining: string) => {
      return `meta ${goal} (faltam ${remaining})`
    },
    describeGoalReached: (goal: string) => {
      return `meta ${goal} alcançada`
    },
    noRecords: "Registre seu peso para começar a acompanhar.",
    periodLabel: "Período",
    periods: [
      { value: "7", label: "7d" },
      { value: "30", label: "30d" },
      { value: "90", label: "90d" },
    ],
    describeChartLabel: (days: string, current: string) => {
      return `Peso dos últimos ${days} dias, último ${current}`
    },
    oneRecordHint:
      "Registre seu peso de novo nos próximos dias para ver a linha da sua evolução.",
    noRecordsInPeriod:
      "Nenhuma pesagem neste período. Escolha um período maior ou registre o peso de hoje.",
    emptyChart:
      "Seu gráfico aparece aqui a partir do segundo registro de peso.",
    placeholder: "Peso de hoje",
    describeInputLabel: (unit: string) => {
      return `Peso de hoje em ${unit}`
    },
    register: "Registrar",
    replaceHint: "Registrar de novo hoje substitui o valor.",
    registered: "Peso registrado, suas metas foram recalculadas",
    tooltip: "Peso",
  },
  measurements: {
    title: "Evolução",
    describeDescription: (unit: string) => {
      return `Quanto cada medida mudou, em ${unit}`
    },
    periodLabel: "Período",
    periods: [
      { value: "30", label: "30d" },
      { value: "90", label: "90d" },
      { value: "year", label: "1 ano" },
    ],
  },
} as const

export { PROGRESS_COPY }
