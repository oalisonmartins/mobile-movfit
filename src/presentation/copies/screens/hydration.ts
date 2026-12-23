const HYDRATION_COPY = {
  title: "Água",
  back: "Voltar",
  settings: "Ajustar meta e lembretes",
  litersUnit: "L",
  describeTarget: (target: string) => {
    return `de ${target} hoje`
  },
  describeRemaining: (remaining: string) => {
    return `Faltam ${remaining}`
  },
  goalReached: "Meta do dia batida",
  noGoal: "Sem meta definida",
  goalHint: "A linha tracejada é a meta.",
  describeBottle: (consumed: string, target: string) => {
    return `Garrafa com ${consumed} de ${target}`
  },
  describeAmount: (amount: string) => {
    return `+${amount}`
  },
  describeAmountLabel: (amount: string) => {
    return `Registrar ${amount}`
  },
  other: "Outro",
  otherLabel: "Registrar outro valor",
  today: "Hoje",
  describeRemove: (time: string) => {
    return `Remover registro das ${time}`
  },
  describeEdit: (time: string) => {
    return `Editar registro das ${time}`
  },
  editSheet: {
    title: "Editar registro",
    describeDescription: (time: string) => {
      return `Quanto você bebeu às ${time}?`
    },
    submit: "Salvar",
  },
  empty: "Nenhum registro hoje. Comece com um copo d'água.",
  describeRemoved: (amount: string) => {
    return `${amount} removidos`
  },
  undo: "Desfazer",
  reasons: {
    workout: "treino",
    heat: "calor",
    pregnancy: "gestação",
  },
  describeReasons: (extra: string, reasons: string[]) => {
    return `${extra} hoje: ${reasons.join(" e ")}`
  },
  openBreakdown: "Ver como a meta de hoje foi calculada",
  howItWorks: "Como a meta de hoje é calculada",
  breakdown: {
    title: "Sua meta de água hoje",
    description: "O app ajusta sozinho a cada dia.",
    base: "Base",
    baseDescription: "Pelo seu peso e idade",
    workout: "Treino de hoje",
    workoutDescription: "Pelo tempo de treino e quanto você sua",
    pregnancy: "Gestação ou amamentação",
    pregnancyDescription: "Seu corpo precisa de mais água agora",
    heat: "Calor",
    describeHeat: (temperature: string) => {
      return `Sensação de até ${temperature} °C`
    },
    heatWithoutTemperature: "Previsão de dia quente",
    total: "Total",
    describeExtra: (amount: string) => {
      return `+${amount}`
    },
    attribution: "Previsão do tempo: MET Norway (CC BY 4.0)",
  },
  settingsSheet: {
    title: "Meta e lembretes",
    description: "Sua meta de água e o aviso quando você fica para trás.",
    targetLabel: "Meta diária",
    targetHint: "Muda sozinha com o seu treino e o calor do dia.",
    reminderLabel: "Lembrete de água",
    reminderDescription: "Avisa se você estiver atrasado na meta",
    adjustGoals: "Ajustar metas",
  },
} as const

export { HYDRATION_COPY }
