const NEW_MEASUREMENT_COPY = {
  close: "Cancelar medição",
  stepsLabel: "Progresso da medição",
  describePosition: (position: number, total: number) => {
    return `Medida ${position} de ${total}`
  },
  fieldLabel: "Circunferência",
  describeInputLabel: (site: string, unit: string) => {
    return `${site} em ${unit}`
  },
  describeLast: (value: string, date: string) => {
    return `Última vez: ${value} em ${date}`
  },
  firstTime: "Primeira vez medindo este ponto",
  skip: "Pular",
  next: "Próxima",
  save: "Salvar medição",
  empty: "Informe ao menos uma medida",
  saved: "Medidas salvas com sucesso!",
  start: "Nova medição",
} as const

export { NEW_MEASUREMENT_COPY }
