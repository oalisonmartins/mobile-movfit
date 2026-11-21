const HYDRATION_COPY = {
  title: "Água",
  back: "Voltar",
  settings: "Ajustar meta e lembretes",
  litersUnit: "L",
  describeTarget: (target: string) => `de ${target} hoje`,
  describeRemaining: (remaining: string) => `Faltam ${remaining}`,
  goalReached: "Meta do dia batida",
  noGoal: "Sem meta definida",
  goalHint: "A linha tracejada é a meta.",
  describeBottle: (consumed: string, target: string) =>
    `Garrafa com ${consumed} de ${target}`,
  describeAmount: (amount: string) => `+${amount}`,
  describeAmountLabel: (amount: string) => `Registrar ${amount}`,
  other: "Outro",
  otherLabel: "Registrar outro valor",
  today: "Hoje",
  describeRemove: (time: string) => `Remover registro das ${time}`,
  empty: "Nenhum registro hoje. Comece com um copo d'água.",
  describeRemoved: (amount: string) => `${amount} removidos`,
  undo: "Desfazer",
  settingsSheet: {
    title: "Meta e lembretes",
    description: "Sua meta de água e o aviso quando você fica para trás.",
    targetLabel: "Meta diária",
    targetHint: "Calculada pelo seu peso e nível de atividade.",
    reminderLabel: "Lembrete de água",
    reminderDescription: "Avisa se você estiver atrasado na meta",
    adjustGoals: "Ajustar metas",
  },
} as const

export { HYDRATION_COPY }
