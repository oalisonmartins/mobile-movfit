const CONNECTIVITY_COPY = {
  today: "hoje",
  describeOffline: ({ day, time }: { day: string; time: string }) => {
    return `Sem conexão. Mostrando os dados de ${day} às ${time}.`
  },
} as const

export { CONNECTIVITY_COPY }
